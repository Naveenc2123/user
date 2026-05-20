"use client";
// app/cart/page.tsx
// Shopping cart page - shows items, quantity controls, and checkout

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import useStore from "@/store/store";

export default function CartPage() {
  const { data: session } = useSession();
  const router = useRouter();

  // Get the current user's ID from session
  // NextAuth doesn't include "id" by default - we cast to any to access it
  // In production: extend the Session type in next-auth.d.ts
  const userId = (session?.user as any)?.id?.toString() || session?.user?.email || "";

  // All cart actions from the store
  const cartItems = useStore((state) => state.getCartItems(userId));
  const addToCart = useStore((state) => state.addToCart);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const updateQuantity = useStore((state) => state.updateQuantity);
  const clearCart = useStore((state) => state.clearCart);
  const cartTotal = useStore((state) => state.getCartTotal(userId));

  // Order actions from the store
  const placeOrder = useStore((state) => state.placeOrder);

  // ── Handle buy single item ──
  const handleBuyItem = async (item: any) => {
    try {
      // Send just this item to the API
      const response = await fetch("/ApiGeneration/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: [item] }),
      });

      if (response.ok) {
        // Create an order with just this item in the store
        placeOrder(userId, [item], item.price * item.quantity);
        // Remove this item from cart
        removeFromCart(userId, item.id);
        alert(`✅ Order placed for ${item.name}!`);
        router.push("/orders");
      } else {
        alert("Order failed. Please try again.");
      }
    } catch (err) {
      console.error("Buy item error:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  // ── Handle buy all items ──
  const handleBuyAll = async () => {
    if (cartItems.length === 0) return;

    try {
      const response = await fetch("/ApiGeneration/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cartItems }),
      });

      if (response.ok) {
        // Save order to store BEFORE clearing cart
        placeOrder(userId, cartItems, cartTotal);
        // Now clear the cart
        clearCart(userId);
        alert("✅ Order placed successfully!");
        router.push("/orders");
      } else {
        alert("Checkout failed. Please try again.");
      }
    } catch (err) {
      console.error("Checkout error:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  // ── Not logged in or empty cart ──
  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] gap-4">
        <p className="text-xl text-gray-500">Please log in to view your cart</p>
        <button
          onClick={() => router.push("/login")}
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
        >
          Go to Login
        </button>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] gap-4">
        <span className="text-6xl">🛒</span>
        <p className="text-xl text-gray-500">Your cart is empty</p>
        <button
          onClick={() => router.push("/product")}
          className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600"
        >
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24 px-4 py-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => router.push("/product")}
            className="bg-blue-400 text-white px-4 py-2 rounded-lg hover:bg-blue-500 text-sm"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-gray-800">
            Your Cart ({cartItems.length} {cartItems.length === 1 ? "item" : "items"})
          </h1>
        </div>

        {/* Cart Items */}
        <div className="flex flex-col gap-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              {/* Product Image */}
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-contain rounded-lg bg-gray-50"
              />

              {/* Product Details */}
              <div className="flex-grow">
                <h3 className="font-semibold text-gray-800">
                  {item.name.length > 40
                    ? `${item.name.slice(0, 40)}...`
                    : item.name}
                </h3>
                <p className="text-green-600 font-bold">${item.price}</p>
                <p className="text-gray-500 text-sm">
                  Subtotal: ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-2 py-1">
                <button
                  onClick={() => updateQuantity(userId, item.id, -1)}
                  className="w-8 h-8 flex items-center justify-center text-gray-700 hover:bg-gray-200 rounded"
                >
                  −
                </button>
                <span className="w-6 text-center font-semibold">{item.quantity}</span>
                <button
                  onClick={() => addToCart(userId, item)}
                  className="w-8 h-8 flex items-center justify-center text-gray-700 hover:bg-gray-200 rounded"
                >
                  +
                </button>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleBuyItem(item)}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm"
                >
                  Buy
                </button>
                <button
                  onClick={() => removeFromCart(userId, item.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Total and Checkout */}
        <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600">Total ({cartItems.length} items):</span>
            <span className="text-2xl font-bold text-green-600">
              ${cartTotal.toFixed(2)}
            </span>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => clearCart(userId)}
              className="flex-1 border border-gray-300 text-gray-600 py-3 rounded-xl hover:bg-gray-50"
            >
              Clear Cart
            </button>
            <button
              onClick={handleBuyAll}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-xl font-semibold"
            >
              Buy All — ${cartTotal.toFixed(2)}
            </button>
          </div>

          {/* Link to orders */}
          <button
            onClick={() => router.push("/orders")}
            className="w-full mt-3 text-center text-blue-500 hover:underline text-sm"
          >
            View Order History →
          </button>
        </div>
      </div>
    </div>
  );
}
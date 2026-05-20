"use client";
// app/product/[id]/page.tsx
// Individual product detail page
// Fixed bugs:
// - was using old store (UserCart) - now uses new useStore
// - storedItems didn't exist - now uses addToCart(userId, product)
// - session check works correctly

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useSession } from "next-auth/react";
import useStore from "@/store/store";

interface ProductType {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export default function ProductDetailPage() {
  const router = useRouter();
  const params = useParams(); // gets { id: "5" } from the URL
  const id = params?.id; // the product ID from the URL

  const { data: session } = useSession();
  const [product, setProduct] = useState<ProductType | null>(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false); // for "Added!" feedback

  // Get userId from session
  const userId =
    (session?.user as any)?.id?.toString() || session?.user?.email || "";

  // Get addToCart from the new store
  const addToCart = useStore((state) => state.addToCart);

  // Fetch product details from FakeStore API
  useEffect(() => {
    if (!id) return;

    async function fetchProduct() {
      try {
        setLoading(true);
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) throw new Error("Product not found");
        const data = await res.json();
        setProduct(data);
      } catch (error) {
        console.error("Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  // Handle Add to Cart button
  const handleAddToCart = () => {
    // If not logged in, redirect to login page
    if (!session) {
      router.push("/login");
      return;
    }

    if (!product) return;

    // Add to cart in the store
    // We pass "name" because our store normalizes title → name
    addToCart(userId, {
      id: product.id,
      name: product.title, // store expects "name", API gives "title"
      price: product.price,
      image: product.image,
      quantity: 1, // addToCart will handle incrementing if already in cart
    });

    // Show feedback to user
    setAdded(true);
    setTimeout(() => setAdded(false), 2000); // reset after 2 seconds
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" />
      </div>
    );
  }

  // Product not found
  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <p className="text-xl text-gray-500">Product not found</p>
        <button
          onClick={() => router.push("/product")}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-center p-6">
      <div className="flex flex-col md:flex-row gap-8 bg-white p-6 rounded-2xl shadow-lg max-w-4xl w-full">

        {/* Product Image */}
        <div className="flex justify-center items-center w-full md:w-1/2 bg-gray-50 rounded-xl p-4">
          <img
            src={product.image}
            alt={product.title}
            className="h-72 object-contain"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center w-full md:w-1/2 gap-3">
          {/* Category badge */}
          <span className="text-xs text-blue-500 font-semibold uppercase tracking-wide">
            {product.category}
          </span>

          {/* Title */}
          <h1 className="text-2xl font-bold text-gray-800">{product.title}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span className="text-yellow-400">★</span>
            <span>{product.rating.rate}</span>
            <span className="text-gray-300">|</span>
            <span>{product.rating.count} reviews</span>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm leading-relaxed">
            {product.description}
          </p>

          {/* Price */}
          <p className="text-3xl font-bold text-green-600">${product.price}</p>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-2">
            <button
              onClick={handleAddToCart}
              className={`flex-1 py-3 rounded-xl font-semibold text-white transition-colors ${
                added
                  ? "bg-green-500 hover:bg-green-600"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {added ? "✓ Added to Cart!" : "Add to Cart"}
            </button>

            <button
              onClick={() => router.push("/cart")}
              className="flex-1 py-3 rounded-xl font-semibold bg-orange-500 hover:bg-orange-600 text-white"
            >
              Go to Cart
            </button>
          </div>

          {/* Back link */}
          <button
            onClick={() => router.back()}
            className="text-sm text-gray-400 hover:text-gray-600 mt-2"
          >
            ← Back to Products
          </button>
        </div>
      </div>
    </div>
  );
}
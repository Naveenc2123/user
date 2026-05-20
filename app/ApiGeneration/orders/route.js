// app/ApiGeneration/orders/route.js
// API routes for orders:
//   GET  /ApiGeneration/orders?userId=123  → get orders for a user
//   POST /ApiGeneration/orders             → create a new order

import { NextResponse } from "next/server";

// In-memory store for orders (resets when server restarts)
// In a real app you'd use a database (MongoDB, PostgreSQL, etc.)
let orders = [];

// ── GET: Retrieve orders for a specific user ──────────────────────────────────
export async function GET(request) {
  // Get userId from query params: /ApiGeneration/orders?userId=123
  const { searchParams } = new URL(request.url);
  const userId = searchParams.get("userId");

  if (!userId) {
    // If no userId given, return all orders (for admin use)
    return NextResponse.json({ orders }, { status: 200 });
  }

  // Filter orders for this specific user
  const userOrders = orders.filter((order) => order.userId === userId);

  // Return newest first
  const sorted = [...userOrders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return NextResponse.json({ orders: sorted }, { status: 200 });
}

// ── POST: Create a new order ──────────────────────────────────────────────────
export async function POST(request) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.userId || !body.items || body.items.length === 0) {
      return NextResponse.json(
        { error: "userId and items are required" },
        { status: 400 } // 400 = Bad Request
      );
    }

    // Calculate total from items (as a safety check)
    const total = body.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    // Create the new order object
    const newOrder = {
      id: `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      userId: body.userId,
      items: body.items,
      total: parseFloat(total.toFixed(2)),
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    // Save to our in-memory array
    orders.push(newOrder);

    console.log("New order created:", newOrder.id);

    // Return the created order with 201 (Created) status
    return NextResponse.json(
      { message: "Order placed successfully", order: newOrder },
      { status: 201 }
    );
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 } // 500 = Internal Server Error
    );
  }
}
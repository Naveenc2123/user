"use client";
// app/product/page.tsx
// This is the main product listing page
// It has: search box, category filter, price range filter, sort options

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import useStore from "@/store/store";

// Shape of each product from our API
interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  description: string;
  category: string;
  rating: { rate: number; count: number };
}

// ─── Small Product Card Component ────────────────────────────────────────────
function ProductCard({ data }: { data: Product }) {
  return (
    <Link href={`/product/${data.id}`}>
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-3 cursor-pointer border border-gray-100 hover:border-blue-200 h-full flex flex-col">
        {/* Product Image */}
        <div className="flex justify-center items-center h-44 bg-gray-50 rounded-lg mb-3">
          <img
            src={data.image}
            alt={data.title}
            className="h-40 w-40 object-contain"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col flex-grow gap-1">
          {/* Category badge */}
          <span className="text-xs text-blue-500 font-medium capitalize">
            {data.category}
          </span>

          {/* Title - truncate long titles */}
          <h3 className="font-semibold text-gray-800 text-sm leading-tight">
            {data.title.length > 50
              ? `${data.title.slice(0, 50)}...`
              : data.title}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <span className="text-yellow-400">★</span>
            <span>{data.rating.rate}</span>
            <span>({data.rating.count})</span>
          </div>

          {/* Price - push to bottom */}
          <div className="mt-auto pt-2">
            <span className="text-lg font-bold text-green-600">
              ${data.price}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

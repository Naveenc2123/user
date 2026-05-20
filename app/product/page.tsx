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


// ─── Main Product Page ────────────────────────────────────────────────────────
export default function ProductPage() {
  // All products loaded from API
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  // Products after search/filter applied
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  // List of unique categories from products
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Read and update filters from Zustand store
  const filters = useStore((state) => state.filters);
  const setSearchQuery = useStore((state) => state.setSearchQuery);
  const setCategory = useStore((state) => state.setCategory);
  const setPriceRange = useStore((state) => state.setPriceRange);
  const setSortBy = useStore((state) => state.setSortBy);
  const resetFilters = useStore((state) => state.resetFilters);

  // Local state for the price input fields
  // We use local state so user can type freely, then we apply on blur/button
  const [minInput, setMinInput] = useState("");
  const [maxInput, setMaxInput] = useState("");

  // ── Fetch products from our local API route ──
  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        const res = await fetch("/ApiGeneration/data");
        if (!res.ok) throw new Error("Failed to fetch products");
        const data: Product[] = await res.json();
        setAllProducts(data);

        // Extract unique categories from products
        const cats = [...new Set(data.map((p) => p.category))];
        setCategories(cats);
      } catch (err) {
        setError("Could not load products. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  // ── Apply filters whenever products or filters change ──
  const applyFilters = useCallback(() => {
    let result = [...allProducts];

    // 1. Search filter - check title and description
    if (filters.searchQuery.trim()) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // 2. Category filter
    if (filters.selectedCategory) {
      result = result.filter((p) => p.category === filters.selectedCategory);
    }

    // 3. Price range filter
    if (filters.minPrice > 0) {
      result = result.filter((p) => p.price >= filters.minPrice);
    }
    if (filters.maxPrice > 0) {
      result = result.filter((p) => p.price <= filters.maxPrice);
    }

    // 4. Sort
    switch (filters.sortBy) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      default:
        // Keep original order
        break;
    }

    setFilteredProducts(result);
  }, [allProducts, filters]);

  // Re-run filter logic whenever allProducts or filters change
  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  // Apply price range when user clicks "Apply" button
  const handleApplyPrice = () => {
    const min = minInput ? parseFloat(minInput) : 0;
    const max = maxInput ? parseFloat(maxInput) : 0;
    setPriceRange(min, max);
  };

  // Reset everything including local price inputs
  const handleReset = () => {
    resetFilters();
    setMinInput("");
    setMaxInput("");
  };

  // Check if any filter is active (to show/hide reset button)
  const hasActiveFilters =
    filters.searchQuery ||
    filters.selectedCategory ||
    filters.minPrice > 0 ||
    filters.maxPrice > 0 ||
    filters.sortBy !== "default";

  // ── Loading State ──
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500" />
      </div>
    );
  }

  // ── Error State ──
  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <p className="text-red-500 text-lg">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* ── Page Header ── */}
      <div className="bg-white shadow-sm py-6 px-4 mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Products</h1>

        {/* ── Search Box ── */}
        <div className="relative max-w-2xl">
          <input
            type="text"
            placeholder="Search products by name, category..."
            value={filters.searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-700"
          />
          {/* Search icon */}
          <span className="absolute left-3 top-3.5 text-gray-400 text-lg">🔍</span>

          {/* Clear search button */}
          {filters.searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 text-xl"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="px-4 flex flex-col md:flex-row gap-6">
        {/* ── Sidebar Filters ── */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm p-4 sticky top-20">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-bold text-gray-800 text-lg">Filters</h2>
              {hasActiveFilters && (
                <button
                  onClick={handleReset}
                  className="text-sm text-red-500 hover:text-red-700 font-medium"
                >
                  Reset All
                </button>
              )}
            </div>

            {/* ── Category Filter ── */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-700 mb-2">Category</h3>
              <div className="flex flex-col gap-2">
                {/* "All" option */}
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="category"
                    value=""
                    checked={filters.selectedCategory === ""}
                    onChange={() => setCategory("")}
                    className="accent-blue-500"
                  />
                  <span className="text-sm text-gray-700">All Categories</span>
                </label>

                {/* One radio button per category */}
                {categories.map((cat) => (
                  <label key={cat} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      value={cat}
                      checked={filters.selectedCategory === cat}
                      onChange={() => setCategory(cat)}
                      className="accent-blue-500"
                    />
                    <span className="text-sm text-gray-700 capitalize">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* ── Price Range Filter ── */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-700 mb-2">Price Range</h3>
              <div className="flex gap-2 mb-2">
                <input
                  type="number"
                  placeholder="Min $"
                  value={minInput}
                  onChange={(e) => setMinInput(e.target.value)}
                  min="0"
                  className="w-1/2 border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                />
                <input
                  type="number"
                  placeholder="Max $"
                  value={maxInput}
                  onChange={(e) => setMaxInput(e.target.value)}
                  min="0"
                  className="w-1/2 border border-gray-300 rounded-lg px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                />
              </div>
              <button
                onClick={handleApplyPrice}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white text-sm py-2 rounded-lg"
              >
                Apply Price
              </button>
              {/* Show active price filter */}
              {(filters.minPrice > 0 || filters.maxPrice > 0) && (
                <p className="text-xs text-blue-600 mt-1">
                  Active: ${filters.minPrice || "0"} – ${filters.maxPrice || "∞"}
                </p>
              )}
            </div>

            {/* ── Sort Options ── */}
            <div>
              <h3 className="font-semibold text-gray-700 mb-2">Sort By</h3>
              <select
                value={filters.sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
              >
                <option value="default">Default</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Best Rating</option>
              </select>
            </div>
          </div>
        </aside>

        {/* ── Product Grid ── */}
        <main className="flex-1">
          {/* Result count */}
          <p className="text-gray-500 text-sm mb-4">
            Showing {filteredProducts.length} of {allProducts.length} products
          </p>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-xl mb-2">No products found</p>
              <p className="text-gray-400 text-sm">Try changing your search or filters</p>
              <button
                onClick={handleReset}
                className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} data={product} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
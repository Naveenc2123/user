"use client";
// app/component/Navbar.tsx
// Fixed Navbar:
// - Uses new store with per-user cart count
// - Added Orders link
// - Fixed cartCount bug (was reading wrong state)

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { useRouter, usePathname } from "next/navigation";
import { useState } from "react";
import useStore from "@/store/store";

function Navbar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false); // mobile menu open/close

  // Get userId - same logic as cart and orders pages
  const userId =
    (session?.user as any)?.id?.toString() || session?.user?.email || "";

  // Get cart count for the badge (number of items, not number of product types)
  // This uses the new per-user store slice
  const cartCount = useStore((state) => state.getCartCount(userId));

  const handleLogout = () => {
    signOut({ callbackUrl: "/" });
  };

  // Helper to highlight active nav link
  const linkClass = (path: string) =>
    `text-sm font-medium transition-colors ${
      pathname === path
        ? "text-blue-700 font-bold"
        : "text-gray-600 hover:text-blue-600"
    }`;

  return (
    <nav className="bg-blue-300 shadow-md p-4 border-b border-blue-200 sticky w-full top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo / Username */}
        <div className="font-bold text-xl text-gray-800">
          {session?.user?.name ? (
            <span>👋 {session.user.name}</span>
          ) : (
            <span>Lingopolo</span>
          )}
        </div>

        {/* Hamburger menu for mobile */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-700 focus:outline-none"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
            )}
          </svg>
        </button>

        {/* Nav links - desktop always visible, mobile toggleable */}
        <div
          className={`${
            isOpen ? "flex absolute top-16 left-0 w-full bg-blue-400 p-4 z-50 flex-col gap-3 border-b border-blue-300" : "hidden"
          } md:flex md:flex-row md:items-center md:gap-6 md:static md:bg-transparent md:p-0`}
        >
          <Link href="/" className={linkClass("/")}>
            Home
          </Link>

          <Link href="/product" className={linkClass("/product")}>
            Products
          </Link>

          {/* Only show Orders and Cart if logged in */}
          {session && (
            <>
              <Link href="/orders" className={linkClass("/orders")}>
                Orders
              </Link>

              {/* Cart with item count badge */}
              <Link href="/cart" className={`relative ${linkClass("/cart")}`}>
                <span className="text-xl">🛒</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </Link>
            </>
          )}

          {/* Login / Logout button */}
          {session ? (
            <button
              onClick={handleLogout}
              className="text-sm text-red-600 font-medium hover:text-red-800"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => router.push("/login")}
              className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-blue-700"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
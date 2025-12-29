"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  IoHeartOutline,
  IoCartOutline,
  IoPersonOutline,
  IoSearchOutline,
} from "react-icons/io5";
import { useAuthStore } from "@/store/authStore";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { logoutUser } from "@/lib/actions/auth";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const cartItemCount = useCartStore((state) => state.getItemCount());
  const wishlistItems = useWishlistStore((state) => state.items);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = async () => {
    await logoutUser();
    logout();
    setShowUserMenu(false);
    router.push("/");
  };

  return (
    <nav className="sticky top-0 z-50 bg-linear-to-r from-pink-400 via-pink-500 to-purple-400 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-3 hover:scale-110 transition-transform"
          >
            <Image
              src="/cute-shop.png"
              alt="CuteShop Logo"
              width={40}
              height={40}
              className="w-full h-full object-contain"
            />
            <span className="text-2xl font-bold text-white">CuteShop</span>
          </Link>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for cute clothes..."
                className="w-full px-4 py-2 pl-10 rounded-full border-2 border-white/30 bg-white/20 text-white placeholder-white/70 focus:outline-none focus:bg-white/30 transition-all"
              />
              <IoSearchOutline className="absolute left-3 top-1/2 -translate-y-1/2 text-white w-5 h-5" />
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center space-x-6">
            <Link
              href="/products"
              className={`text-white hover:text-pink-100 transition-colors ${
                pathname === "/products" ? "font-bold" : ""
              }`}
            >
              Shop
            </Link>

            {/* Wishlist */}
            <Link href="/wishlist" className="relative group">
              <IoHeartOutline className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-pink-500 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link href="/cart" className="relative group">
              <IoCartOutline className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-white text-pink-500 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                  {cartItemCount}
                </span>
              )}
            </Link>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                onMouseEnter={() => setShowUserMenu(true)}
                className="flex items-center space-x-2 text-white hover:text-pink-100 transition-colors"
              >
                <IoPersonOutline className="w-6 h-6" />
                {isAuthenticated && (
                  <span className="hidden md:block">{user?.name}</span>
                )}
              </button>

              {showUserMenu && (
                <div
                  className="absolute right-0 top-full mt-2 w-48 bg-white rounded-2xl shadow-xl py-2 animate-slideDown z-50"
                  onMouseLeave={() => setShowUserMenu(false)}
                >
                  {isAuthenticated ? (
                    <>
                      {user?.role === "admin" && (
                        <Link
                          href="/admin/products"
                          className="block px-4 py-2 text-gray-800 hover:bg-pink-50 transition-colors"
                          onClick={() => setShowUserMenu(false)}
                        >
                          Admin Panel
                        </Link>
                      )}
                      <Link
                        href="/orders"
                        className="block px-4 py-2 text-gray-800 hover:bg-pink-50 transition-colors"
                        onClick={() => setShowUserMenu(false)}
                      >
                        My Orders
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-gray-800 hover:bg-pink-50 transition-colors"
                      >
                        Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/auth/login"
                        className="block px-4 py-2 text-gray-800 hover:bg-pink-50 transition-colors"
                        onClick={() => setShowUserMenu(false)}
                      >
                        Login
                      </Link>
                      <Link
                        href="/auth/register"
                        className="block px-4 py-2 text-gray-800 hover:bg-pink-50 transition-colors"
                        onClick={() => setShowUserMenu(false)}
                      >
                        Register
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

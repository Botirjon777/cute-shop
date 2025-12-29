"use client";

import Image from "next/image";
import Link from "next/link";
import { IoHeartOutline, IoHeart, IoCartOutline } from "react-icons/io5";
import { Product } from "@/types";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const {
    addItem: addToWishlist,
    removeItem: removeFromWishlist,
    isInWishlist,
  } = useWishlistStore();
  const addToCart = useCartStore((state) => state.addItem);
  const [isAdding, setIsAdding] = useState(false);
  const inWishlist = isInWishlist(product._id);

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (inWishlist) {
      removeFromWishlist(product._id);
    } else {
      addToWishlist({ product });
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsAdding(true);
    addToCart({
      product,
      quantity: 1,
      size: product.sizes[0] || "M",
      color: product.colors[0] || "Default",
    });
    setTimeout(() => setIsAdding(false), 1000);
  };

  return (
    <Link href={`/products/${product._id}`}>
      <div className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden hover:scale-105">
        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-4 right-4 z-10 p-2 bg-white/90 rounded-full shadow-md hover:scale-110 transition-transform"
        >
          {inWishlist ? (
            <IoHeart className="w-6 h-6 text-pink-500 animate-wiggle" />
          ) : (
            <IoHeartOutline className="w-6 h-6 text-pink-500" />
          )}
        </button>

        {/* Product Image */}
        <div className="relative h-64 bg-linear-to-br from-pink-50 to-purple-50 overflow-hidden">
          {product.images && product.images.length > 0 ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-pink-300 text-6xl">
              👗
            </div>
          )}
          {product.featured && (
            <div className="absolute top-4 left-4 px-3 py-1 bg-linear-to-r from-pink-500 to-purple-500 text-white text-sm font-bold rounded-full shadow-md">
              ⭐ Featured
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="p-5">
          <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2 group-hover:text-pink-500 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-600 mb-3 line-clamp-2">
            {product.description}
          </p>

          {/* Price and Add to Cart */}
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-pink-500">
              ${product.price.toFixed(2)}
            </span>
            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className="p-3 bg-linear-to-r from-pink-400 to-pink-500 text-white rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all disabled:opacity-50"
            >
              {isAdding ? (
                <span className="animate-spin">⭐</span>
              ) : (
                <IoCartOutline className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex gap-2 mt-3">
              {product.colors.slice(0, 4).map((color, index) => (
                <div
                  key={index}
                  className="w-6 h-6 rounded-full border-2 border-gray-200"
                  style={{ backgroundColor: color.toLowerCase() }}
                  title={color}
                />
              ))}
              {product.colors.length > 4 && (
                <div className="w-6 h-6 rounded-full border-2 border-gray-200 flex items-center justify-center text-xs text-gray-500">
                  +{product.colors.length - 4}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

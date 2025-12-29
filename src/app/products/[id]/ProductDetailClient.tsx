"use client";

import { useState } from "react";
import Image from "next/image";
import { IoHeartOutline, IoHeart, IoCartOutline } from "react-icons/io5";
import { Product } from "@/types";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";
import Button from "@/components/ui/Button";
import { GiLargeDress } from "react-icons/gi";

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({
  product,
}: ProductDetailClientProps) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "");
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || "");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const {
    addItem: addToWishlist,
    removeItem: removeFromWishlist,
    isInWishlist,
  } = useWishlistStore();
  const addToCart = useCartStore((state) => state.addItem);
  const inWishlist = isInWishlist(product._id);

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(product._id);
    } else {
      addToWishlist({ product });
    }
  };

  const handleAddToCart = () => {
    addToCart({
      product,
      quantity,
      size: selectedSize,
      color: selectedColor,
    });
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative h-[500px] bg-linear-to-br from-pink-50 to-purple-50 rounded-3xl overflow-hidden shadow-xl">
              {product.images && product.images.length > 0 ? (
                <Image
                  src={product.images[selectedImage]}
                  alt={product.name}
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-pink-300 text-9xl">
                  <GiLargeDress className="text-pink-300" />
                </div>
              )}
            </div>

            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative h-24 rounded-2xl overflow-hidden ${
                      selectedImage === index ? "ring-4 ring-pink-400" : ""
                    }`}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">
                {product.name}
              </h1>
              <p className="text-3xl font-bold text-pink-500">
                ${product.price.toFixed(2)}
              </p>
            </div>

            <p className="text-gray-600 text-lg">{product.description}</p>

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Size
                </label>
                <div className="flex gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-6 py-3 rounded-full font-medium transition-all ${
                        selectedSize === size
                          ? "bg-linear-to-r from-pink-400 to-pink-500 text-white shadow-lg scale-105"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Colors */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Color
                </label>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-6 py-3 rounded-full font-medium transition-all ${
                        selectedColor === color
                          ? "bg-linear-to-r from-pink-400 to-pink-500 text-white shadow-lg scale-105"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-3">
                Quantity
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 font-bold text-xl"
                >
                  -
                </button>
                <span className="text-2xl font-bold text-gray-800 w-12 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 rounded-full bg-gray-100 hover:bg-gray-200 font-bold text-xl"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-6">
              <Button
                onClick={handleAddToCart}
                variant="primary"
                size="lg"
                className="flex-1"
              >
                <IoCartOutline className="w-6 h-6" />
                Add to Cart
              </Button>
              <button
                onClick={handleWishlistToggle}
                className="p-4 rounded-full bg-pink-50 hover:bg-pink-100 transition-colors"
              >
                {inWishlist ? (
                  <IoHeart className="w-8 h-8 text-pink-500 animate-wiggle" />
                ) : (
                  <IoHeartOutline className="w-8 h-8 text-pink-500" />
                )}
              </button>
            </div>

            {/* Stock Info */}
            <div className="pt-6 border-t border-gray-200">
              <p className="text-gray-600">
                <span className="font-bold">Stock:</span> {product.stock} items
                available
              </p>
              <p className="text-gray-600">
                <span className="font-bold">Category:</span> {product.category}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

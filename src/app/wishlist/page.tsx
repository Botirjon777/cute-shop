"use client";

import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";
import Image from "next/image";
import Link from "next/link";
import { IoTrashOutline, IoCartOutline } from "react-icons/io5";
import Button from "@/components/ui/Button";
import { GiLargeDress } from "react-icons/gi";
import { RiHeartsFill } from "react-icons/ri";

export default function WishlistPage() {
  const { items, removeItem } = useWishlistStore();
  const addToCart = useCartStore((state) => state.addItem);

  const handleAddToCart = (item: any) => {
    addToCart({
      product: item.product,
      quantity: 1,
      size: item.product.sizes[0] || "M",
      color: item.product.colors[0] || "Default",
    });
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center flex flex-col items-center">
          <div className="text-8xl mb-4 flex justify-center">
            <RiHeartsFill className="text-pink-500" />
          </div>
          <h2 className="text-3xl font-bold text-gray-700 mb-4">
            Your wishlist is empty
          </h2>
          <p className="text-gray-500 mb-8">Save your favorite items here!</p>
          <Link href="/products">
            <Button variant="primary" size="lg">
              Browse Products
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 flex items-center gap-2">
          <RiHeartsFill className="text-pink-500" /> My Wishlist
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item) => (
            <div
              key={item.product._id}
              className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl transition-all"
            >
              <Link href={`/products/${item.product._id}`}>
                <div className="relative h-64 bg-linear-to-br from-pink-50 to-purple-50">
                  {item.product.images && item.product.images.length > 0 ? (
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-pink-300 text-6xl">
                      <GiLargeDress className="text-pink-300" />
                    </div>
                  )}
                </div>
              </Link>

              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
                  {item.product.name}
                </h3>
                <p className="text-2xl font-bold text-pink-500 mb-4">
                  ${item.product.price.toFixed(2)}
                </p>

                <div className="flex gap-2">
                  <Button
                    onClick={() => handleAddToCart(item)}
                    variant="primary"
                    size="sm"
                    className="flex-1"
                  >
                    <IoCartOutline className="w-5 h-5" />
                    Add to Cart
                  </Button>
                  <button
                    onClick={() => removeItem(item.product._id)}
                    className="p-3 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                  >
                    <IoTrashOutline className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { getUserOrders } from "@/lib/actions/orders";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";
import { Order } from "@/types";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import {
  IoReceipt,
  IoCheckmarkCircle,
  IoTimeOutline,
  IoCloseCircle,
} from "react-icons/io5";
import { HiOutlineTruck } from "react-icons/hi2";
import { LuPackage } from "react-icons/lu";

export default function OrdersPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/");
      return;
    }

    async function fetchOrders() {
      try {
        const result = await getUserOrders();
        if (result.success && result.orders) {
          setOrders(result.orders as Order[]);
        } else {
          setError(result.error || "Failed to load orders");
        }
      } catch (err) {
        setError("Failed to load orders");
      } finally {
        setLoading(false);
      }
    }

    fetchOrders();
  }, [isAuthenticated, router]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <IoTimeOutline className="w-5 h-5" />;
      case "processing":
        return <LuPackage className="w-5 h-5" />;
      case "shipped":
        return <HiOutlineTruck className="w-5 h-5" />;
      case "delivered":
        return <IoCheckmarkCircle className="w-5 h-5" />;
      case "cancelled":
        return <IoCloseCircle className="w-5 h-5" />;
      default:
        return <IoReceipt className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700";
      case "processing":
        return "bg-blue-100 text-blue-700";
      case "shipped":
        return "bg-purple-100 text-purple-700";
      case "delivered":
        return "bg-green-100 text-green-700";
      case "cancelled":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin text-6xl mb-4 flex justify-center">
            <IoReceipt className="text-pink-500" />
          </div>
          <p className="text-gray-600">Loading your orders...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 flex justify-center">
            <IoCloseCircle className="text-red-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-700 mb-4">{error}</h2>
          <Link href="/auth/login">
            <Button variant="primary" size="lg">
              Login to View Orders
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center flex flex-col items-center">
          <div className="text-8xl mb-4 flex justify-center">
            <IoReceipt className="text-pink-500" />
          </div>
          <h2 className="text-3xl font-bold text-gray-700 mb-4">
            No orders yet
          </h2>
          <p className="text-gray-500 mb-8">
            Start shopping to see your orders here!
          </p>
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
          <IoReceipt className="text-pink-500" /> My Orders
        </h1>

        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl transition-all"
            >
              {/* Order Header */}
              <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
                <div>
                  <p className="text-sm text-gray-500">Order ID</p>
                  <p className="text-lg font-bold text-gray-800">
                    #{order._id.slice(-8).toUpperCase()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Order Date</p>
                  <p className="text-lg font-medium text-gray-800">
                    {new Date(order.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Status</p>
                  <span
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {getStatusIcon(order.status)}
                    {order.status.charAt(0).toUpperCase() +
                      order.status.slice(1)}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total</p>
                  <p className="text-2xl font-bold text-pink-500">
                    ${order.total.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Order Items */}
              <div className="border-t border-gray-200 pt-6 mb-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">
                  Items ({order.items.length})
                </h3>
                <div className="space-y-4">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="relative w-20 h-20 bg-linear-to-br from-pink-50 to-purple-50 rounded-2xl overflow-hidden shrink-0">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-pink-300 text-3xl">
                            <LuPackage />
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800">{item.name}</h4>
                        <p className="text-sm text-gray-600">
                          Size: <span className="font-medium">{item.size}</span>{" "}
                          | Color:{" "}
                          <span className="font-medium">{item.color}</span>
                        </p>
                        <p className="text-sm text-gray-600">
                          Quantity: {item.quantity}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-pink-500">
                          ${item.price.toFixed(2)}
                        </p>
                        <p className="text-sm text-gray-500">
                          ${(item.price * item.quantity).toFixed(2)} total
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Address */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="text-lg font-bold text-gray-800 mb-3">
                  Shipping Address
                </h3>
                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="font-medium text-gray-800">
                    {order.shippingAddress.fullName}
                  </p>
                  <p className="text-gray-600">
                    {order.shippingAddress.address}
                  </p>
                  <p className="text-gray-600">
                    {order.shippingAddress.city},{" "}
                    {order.shippingAddress.postalCode}
                  </p>
                  <p className="text-gray-600">
                    Phone: {order.shippingAddress.phone}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

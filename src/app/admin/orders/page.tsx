"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";
import { getAllOrders, updateOrderStatus } from "@/lib/actions/orders";
import {
  IoReceiptOutline,
  IoCheckmarkCircle,
  IoTimeOutline,
  IoCar,
  IoCloseCircle,
  IoCube,
  IoPersonOutline,
  IoMailOutline,
} from "react-icons/io5";

interface OrderWithUser {
  _id: string;
  userId: {
    _id: string;
    name: string;
    email: string;
  } | null;
  items: any[];
  total: number;
  status: string;
  shippingAddress: any;
  createdAt: Date;
  updatedAt: Date;
}

export default function AdminOrdersPage() {
  const router = useRouter();
  const { user, isAuthenticated } = useAuthStore();
  const [orders, setOrders] = useState<OrderWithUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "admin") {
      router.push("/auth/login");
      return;
    }

    loadOrders();
  }, [isAuthenticated, user, router]);

  const loadOrders = async () => {
    setLoading(true);
    const result = await getAllOrders();
    if (result.success && result.orders) {
      setOrders(result.orders as OrderWithUser[]);
    }
    setLoading(false);
  };

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    setUpdatingOrderId(orderId);
    const result = await updateOrderStatus(orderId, newStatus);

    if (result.success) {
      // Update local state
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === orderId ? { ...order, status: newStatus } : order
        )
      );
    } else {
      alert(result.error || "Failed to update order status");
    }

    setUpdatingOrderId(null);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <IoTimeOutline className="w-5 h-5" />;
      case "processing":
        return <IoCube className="w-5 h-5" />;
      case "shipped":
        return <IoCar className="w-5 h-5" />;
      case "delivered":
        return <IoCheckmarkCircle className="w-5 h-5" />;
      case "cancelled":
        return <IoCloseCircle className="w-5 h-5" />;
      default:
        return <IoReceiptOutline className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "processing":
        return "bg-blue-100 text-blue-700 border-blue-300";
      case "shipped":
        return "bg-purple-100 text-purple-700 border-purple-300";
      case "delivered":
        return "bg-green-100 text-green-700 border-green-300";
      case "cancelled":
        return "bg-red-100 text-red-700 border-red-300";
      default:
        return "bg-gray-100 text-gray-700 border-gray-300";
    }
  };

  if (!isAuthenticated || user?.role !== "admin") {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-gray-800 flex items-center gap-2">
            <IoReceiptOutline className="text-pink-500" />
            Order Management
          </h1>
          <div className="text-sm text-gray-600">
            Total Orders: <span className="font-bold">{orders.length}</span>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin text-6xl mb-4 flex justify-center">
              <IoReceiptOutline className="text-pink-500" />
            </div>
            <p className="text-gray-500">Loading orders...</p>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-3xl shadow-lg">
            <div className="text-6xl mb-4 flex justify-center">
              <IoReceiptOutline className="text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold text-gray-700 mb-2">
              No orders yet
            </h2>
            <p className="text-gray-500">
              Orders will appear here when customers place them.
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-linear-to-r from-pink-400 to-purple-400 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left">Order ID</th>
                    <th className="px-6 py-4 text-left">Customer</th>
                    <th className="px-6 py-4 text-left">Date</th>
                    <th className="px-6 py-4 text-left">Items</th>
                    <th className="px-6 py-4 text-left">Total</th>
                    <th className="px-6 py-4 text-left">Status</th>
                    <th className="px-6 py-4 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {orders.map((order) => (
                    <tr
                      key={order._id}
                      className="hover:bg-pink-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="font-mono text-sm text-gray-600">
                          #{order._id.slice(-8).toUpperCase()}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {order.userId ? (
                          <div>
                            <div className="font-medium text-gray-800 flex items-center gap-1">
                              <IoPersonOutline className="w-4 h-4" />
                              {order.userId.name}
                            </div>
                            <div className="text-sm text-gray-500 flex items-center gap-1">
                              <IoMailOutline className="w-4 h-4" />
                              {order.userId.email}
                            </div>
                          </div>
                        ) : (
                          <span className="text-gray-400">Unknown</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        <div>
                          {new Date(order.createdAt).toLocaleDateString()}
                        </div>
                        <div className="text-sm text-gray-500">
                          {new Date(order.createdAt).toLocaleTimeString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">
                        {order.items.length} item(s)
                      </td>
                      <td className="px-6 py-4 font-bold text-pink-500">
                        ${order.total.toFixed(2)}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {getStatusIcon(order.status)}
                          {order.status.charAt(0).toUpperCase() +
                            order.status.slice(1)}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <select
                          value={order.status}
                          onChange={(e) =>
                            handleStatusChange(order._id, e.target.value)
                          }
                          disabled={updatingOrderId === order._id}
                          className="px-3 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                        {updatingOrderId === order._id && (
                          <div className="text-xs text-gray-500 mt-1">
                            Updating...
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

"use server";

import { revalidatePath } from "next/cache";
import connectDB from "@/lib/mongodb";
import Order from "@/lib/models/Order";
import { getCurrentUser } from "./auth";

export async function createOrder(data: {
  items: any[];
  total: number;
  shippingAddress: any;
}) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Please login to create an order" };
    }

    await connectDB();

    const order = await Order.create({
      userId: user._id,
      items: data.items,
      total: data.total,
      shippingAddress: data.shippingAddress,
      status: "pending",
    });

    revalidatePath("/orders");

    return {
      success: true,
      order: {
        ...order.toObject(),
        _id: order._id.toString(),
      },
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function getUserOrders() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { success: false, error: "Please login to view orders" };
    }

    await connectDB();

    const orders = (await Order.find({ userId: user._id })
      .sort({ createdAt: -1 })
      .lean()) as Array<any>;

    return {
      success: true,
      orders: orders.map((o) => ({
        ...o,
        _id: o._id.toString(),
      })),
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function updateOrderStatus(id: string, status: string) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return { success: false, error: "Unauthorized" };
    }

    await connectDB();

    const order = await Order.findByIdAndUpdate(id, { status }, { new: true });

    if (!order) {
      return { success: false, error: "Order not found" };
    }

    revalidatePath("/admin/orders");
    revalidatePath("/orders");

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function getAllOrders() {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return { success: false, error: "Unauthorized" };
    }

    await connectDB();

    const orders = (await Order.find({})
      .sort({ createdAt: -1 })
      .populate("userId", "name email")
      .lean()) as Array<any>;

    return {
      success: true,
      orders: orders.map((o) => ({
        ...o,
        _id: o._id.toString(),
        items: o.items.map((item: any) => ({
          ...item,
          productId: item.productId.toString(),
          _id: item._id ? item._id.toString() : undefined,
        })),
        userId: o.userId
          ? {
              _id: o.userId._id.toString(),
              name: o.userId.name,
              email: o.userId.email,
            }
          : null,
      })),
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

"use server";

import { revalidatePath } from "next/cache";
import connectDB from "@/lib/mongodb";
import Product from "@/lib/models/Product";
import { getCurrentUser } from "./auth";

export async function getProducts(filters?: {
  category?: string;
  featured?: boolean;
  search?: string;
}) {
  try {
    await connectDB();

    let query: any = {};

    if (filters?.category) {
      query.category = filters.category;
    }

    if (filters?.featured !== undefined) {
      query.featured = filters.featured;
    }

    if (filters?.search) {
      query.$or = [
        { name: { $regex: filters.search, $options: "i" } },
        { description: { $regex: filters.search, $options: "i" } },
      ];
    }

    const products = (await Product.find(query)
      .sort({ createdAt: -1 })
      .lean()) as Array<any>;

    return {
      success: true,
      products: products.map((p) => ({
        ...p,
        _id: p._id.toString(),
      })),
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function getProductById(
  id: string
): Promise<
  | { success: true; product: import("@/types").Product }
  | { success: false; error: string }
> {
  try {
    await connectDB();

    const product = (await Product.findById(id).lean()) as any;

    if (!product) {
      return { success: false, error: "Product not found" };
    }

    return {
      success: true,
      product: {
        _id: product._id.toString(),
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        sizes: product.sizes,
        colors: product.colors,
        images: product.images,
        stock: product.stock,
        featured: product.featured,
        createdAt: product.createdAt,
        updatedAt: product.updatedAt,
      },
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function createProduct(formData: FormData) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return { success: false, error: "Unauthorized" };
    }

    await connectDB();

    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const price = parseFloat(formData.get("price") as string);
    const category = formData.get("category") as string;
    const stock = parseInt(formData.get("stock") as string);
    const featured = formData.get("featured") === "true";
    const sizes = JSON.parse((formData.get("sizes") as string) || "[]");
    const colors = JSON.parse((formData.get("colors") as string) || "[]");
    const images = JSON.parse((formData.get("images") as string) || "[]");

    const product = await Product.create({
      name,
      description,
      price,
      category,
      stock,
      featured,
      sizes,
      colors,
      images,
    });

    revalidatePath("/admin/products");
    revalidatePath("/products");

    return {
      success: true,
      product: {
        ...product.toObject(),
        _id: product._id.toString(),
      },
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function updateProduct(id: string, formData: FormData) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return { success: false, error: "Unauthorized" };
    }

    await connectDB();

    const name = formData.get("name") as string;
    const description = formData.get("description") as string;
    const price = parseFloat(formData.get("price") as string);
    const category = formData.get("category") as string;
    const stock = parseInt(formData.get("stock") as string);
    const featured = formData.get("featured") === "true";
    const sizes = JSON.parse((formData.get("sizes") as string) || "[]");
    const colors = JSON.parse((formData.get("colors") as string) || "[]");
    const images = JSON.parse((formData.get("images") as string) || "[]");

    const product = await Product.findByIdAndUpdate(
      id,
      {
        name,
        description,
        price,
        category,
        stock,
        featured,
        sizes,
        colors,
        images,
      },
      { new: true }
    );

    if (!product) {
      return { success: false, error: "Product not found" };
    }

    revalidatePath("/admin/products");
    revalidatePath("/products");
    revalidatePath(`/products/${id}`);

    return {
      success: true,
      product: {
        ...product.toObject(),
        _id: product._id.toString(),
      },
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function deleteProduct(id: string) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return { success: false, error: "Unauthorized" };
    }

    await connectDB();

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return { success: false, error: "Product not found" };
    }

    revalidatePath("/admin/products");
    revalidatePath("/products");

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

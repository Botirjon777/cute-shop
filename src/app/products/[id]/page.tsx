import { getProductById } from "@/lib/actions/products";
import { notFound } from "next/navigation";
import ProductDetailClient from "./ProductDetailClient";

export default async function ProductDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;
  const result = await getProductById(id);

  if (!result.success || !result.product) {
    notFound();
  }

  return <ProductDetailClient product={result.product} />;
}

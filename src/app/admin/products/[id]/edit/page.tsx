import { getProductById } from "@/lib/actions/products";
import { notFound } from "next/navigation";
import EditProductClient from "./EditProductClient";

export default async function EditProductPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;
  const result = await getProductById(id);

  if (!result.success || !result.product) {
    notFound();
  }

  return <EditProductClient product={result.product} />;
}

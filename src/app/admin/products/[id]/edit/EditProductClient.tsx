"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { IoImageOutline } from "react-icons/io5";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Button from "@/components/ui/Button";
import { updateProduct } from "@/lib/actions/products";
import { Product } from "@/types";

interface EditProductClientProps {
  product: Product;
}

export default function EditProductClient({ product }: EditProductClientProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sizes, setSizes] = useState<string[]>(product.sizes || []);
  const [colors, setColors] = useState<string[]>(product.colors || []);
  const [images, setImages] = useState<string[]>(
    product.images.length > 0 ? product.images : [""]
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    formData.append("sizes", JSON.stringify(sizes));
    formData.append("colors", JSON.stringify(colors));
    formData.append(
      "images",
      JSON.stringify(images.filter((img) => img.trim()))
    );

    const result = await updateProduct(product._id, formData);

    if (result.success) {
      router.push("/admin/products");
    } else {
      setError(result.error || "Failed to update product");
      setLoading(false);
    }
  };

  const addSize = () => {
    const newSize = prompt("Enter size:");
    if (newSize) setSizes([...sizes, newSize.trim()]);
  };

  const removeSize = (index: number) => {
    setSizes(sizes.filter((_, i) => i !== index));
  };

  const addColor = () => {
    const newColor = prompt("Enter color:");
    if (newColor) setColors([...colors, newColor.trim()]);
  };

  const removeColor = (index: number) => {
    setColors(colors.filter((_, i) => i !== index));
  };

  const addImageUrl = () => {
    setImages([...images, ""]);
  };

  const updateImageUrl = (index: number, value: string) => {
    const newImages = [...images];
    newImages[index] = value;
    setImages(newImages);
  };

  const removeImageUrl = (index: number) => {
    setImages(images.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">
          ✏️ Edit Product
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-lg p-8 space-y-6"
        >
          {error && (
            <div className="p-4 bg-red-50 border-2 border-red-200 rounded-2xl text-red-600">
              {error}
            </div>
          )}

          <Input
            name="name"
            label="Product Name"
            placeholder="Cute Summer Dress"
            defaultValue={product.name}
            required
          />

          <Textarea
            name="description"
            label="Description"
            placeholder="Describe this adorable product..."
            rows={4}
            defaultValue={product.description}
            required
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              name="price"
              type="number"
              step="0.01"
              label="Price ($)"
              placeholder="29.99"
              defaultValue={product.price}
              required
            />

            <Input
              name="stock"
              type="number"
              label="Stock Quantity"
              placeholder="100"
              defaultValue={product.stock}
              required
            />
          </div>

          <Input
            name="category"
            label="Category"
            placeholder="Dresses, Tops, Bottoms, etc."
            defaultValue={product.category}
            required
          />

          {/* Sizes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sizes
            </label>
            <div className="flex flex-wrap gap-2 mb-2">
              {sizes.map((size, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-pink-100 text-pink-600 rounded-full flex items-center gap-2"
                >
                  {size}
                  <button
                    type="button"
                    onClick={() => removeSize(index)}
                    className="text-pink-600 hover:text-pink-800"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <Button type="button" onClick={addSize} variant="outline" size="sm">
              + Add Size
            </Button>
          </div>

          {/* Colors */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Colors
            </label>
            <div className="flex flex-wrap gap-2 mb-2">
              {colors.map((color, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-purple-100 text-purple-600 rounded-full flex items-center gap-2"
                >
                  {color}
                  <button
                    type="button"
                    onClick={() => removeColor(index)}
                    className="text-purple-600 hover:text-purple-800"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
            <Button
              type="button"
              onClick={addColor}
              variant="outline"
              size="sm"
            >
              + Add Color
            </Button>
          </div>

          {/* Image URLs */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <IoImageOutline className="inline w-5 h-5 mr-1" />
              Image URLs
            </label>
            <div className="space-y-3">
              {images.map((image, index) => (
                <div key={index} className="flex gap-2">
                  <Input
                    value={image}
                    onChange={(e) => updateImageUrl(index, e.target.value)}
                    placeholder="https://example.com/image.jpg"
                    className="flex-1"
                  />
                  {images.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeImageUrl(index)}
                      className="px-4 py-2 text-red-500 hover:bg-red-50 rounded-2xl transition-colors"
                    >
                      Remove
                    </button>
                  )}
                </div>
              ))}
            </div>
            <Button
              type="button"
              onClick={addImageUrl}
              variant="outline"
              size="sm"
              className="mt-2"
            >
              + Add Image URL
            </Button>
          </div>

          {/* Featured */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              name="featured"
              id="featured"
              value="true"
              defaultChecked={product.featured}
              className="w-5 h-5 text-pink-500 rounded focus:ring-pink-400"
            />
            <label htmlFor="featured" className="text-gray-700 font-medium">
              ⭐ Mark as Featured Product
            </label>
          </div>

          <div className="flex gap-4 pt-6">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="flex-1"
              loading={loading}
            >
              Update Product
            </Button>
            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => router.back()}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

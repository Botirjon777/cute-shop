import ProductCard from "@/components/client/ProductCard";
import { getProducts } from "@/lib/actions/products";
import { GiLargeDress } from "react-icons/gi";
import { PiButterfly } from "react-icons/pi";

export default async function ProductsPage() {
  const { products } = await getProducts();
  const allProducts = products || [];

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <GiLargeDress className="text-pink-500" /> All Products
          </h1>
          <p className="text-lg text-gray-600">
            Browse our complete collection of adorable clothing
          </p>
        </div>

        {allProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {allProducts.map((product: any) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">
              <PiButterfly className="text-pink-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-700 mb-2">
              No products yet
            </h2>
            <p className="text-gray-500">Check back soon for new arrivals!</p>
          </div>
        )}
      </div>
    </div>
  );
}

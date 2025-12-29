import Banner from "@/components/client/Banner";
import ProductCard from "@/components/client/ProductCard";
import { getProducts } from "@/lib/actions/products";
import Link from "next/link";
import { IoFlower } from "react-icons/io5";
import { RiHeartsFill } from "react-icons/ri";

export default async function Home() {
  const { products } = await getProducts({ featured: true });
  const featuredProducts = products || [];

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Banner />
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Featured Products
          </h2>
          <p className="text-lg text-gray-600">
            Discover our most adorable and popular items
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featuredProducts.slice(0, 8).map((product: any) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>

        {featuredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg flex items-center justify-center gap-2">
              No featured products yet. Check back soon!{" "}
              <RiHeartsFill size={20} />
            </p>
          </div>
        )}

        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-block px-8 py-4 bg-linear-to-r from-pink-400 to-purple-400 text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all"
          >
            View All Products →
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-2">
            <IoFlower className="text-pink-500" />
            Shop by Category
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {["Dresses", "Tops", "Bottoms"].map((category) => (
            <Link
              key={category}
              href={`/products?category=${category}`}
              className="group relative h-48 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:scale-105"
            >
              <div className="absolute inset-0 bg-linear-to-r from-pink-300 to-purple-300 opacity-80 group-hover:opacity-90 transition-opacity" />
              <div className="relative h-full flex items-center justify-center">
                <h3 className="text-3xl font-bold text-white">{category}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

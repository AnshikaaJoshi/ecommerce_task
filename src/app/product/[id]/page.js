"use client";
import { useCart } from "@/context/CartContext";
import { useParams } from "next/navigation";
import { useState, Suspense } from "react";

import Link from "next/link";
import Image from "next/image";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { products } from "@/data/products";

function ProductDetailContent() {
  const params = useParams();
  const { addToCart } = useCart();
  const product = products.find(
    (item) => item.id === Number(params.id)
  );

  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1 flex flex-col items-center justify-center">
          <h1 className="text-2xl font-bold">
            Product Not Found
          </h1>

          <Link href="/" className="text-blue-700 mt-4">
            Back to Home
          </Link>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Back link */}
          <Link href="/" className="inline-flex items-center gap-1 text-sm text-blue-700 hover:underline">
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5" />
    <path d="M12 19l-7-7 7-7" />
  </svg>
  Back to Products
</Link>

          {/* Centre wala card */}
          <div className="mt-6 bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

            {/* Left - Image */}
            <div className="relative w-full h-[320px] md:h-[420px] bg-white rounded-xl overflow-hidden flex items-center justify-center">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain p-6"
              />
            </div>

            {/* Right - Details */}
            <div>
              <p className="text-sm text-gray-500">
                {product.brand} • {product.category}
              </p>

              <h1 className="text-3xl font-bold text-gray-900 mt-2">
                {product.name}
              </h1>

              <p className="text-2xl font-bold text-gray-900 mt-4">
                ₹{product.price}
              </p>

              <p className="mt-4 text-gray-600 leading-relaxed">
                {product.description}
              </p>

              {/* Quantity */}
              <div className="flex items-center gap-4 mt-6">
                <span className="font-semibold text-gray-800">Quantity:</span>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-2 text-lg"
                  >
                    -
                  </button>
                  <span className="px-4 font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-2 text-lg"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                onClick={() => {
                  for (let i = 0; i < quantity; i++) {
                    addToCart(product);
                  }
                }}
                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<p className="text-center py-20 text-gray-500">Loading product...</p>}>
      <ProductDetailContent />
    </Suspense>
  );
}
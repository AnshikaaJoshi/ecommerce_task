
"use client";
import { useCart } from "@/context/CartContext";
import { useParams } from "next/navigation";
import { useState } from "react";

import Link from "next/link";


import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { products } from "@/components/ProductList";

export default function ProductDetailPage() {
    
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

  const descriptions = {
    1: "Enjoy clear sound and comfortable listening with these wireless headphones. Perfect for music, calls and everyday use.",
    2: "Track your daily activities and stay connected with this stylish smartwatch.",
    3: "Stay comfortable while running and exercising with these lightweight running shoes.",
    4: "Experience powerful performance and premium design with this laptop.",
    5: "Enjoy your favourite music anywhere with this portable Bluetooth speaker.",
    6: "Experience excellent performance, premium design and advanced features.",
    7: "Capture beautiful photos and memorable moments with this digital camera.",
    8: "Complete your look with these stylish sunglasses, designed for everyday comfort."
  };

  const categories = {
    1: "Electronics",
    2: "Electronics",
    3: "Fashion",
    4: "Electronics",
    5: "Electronics",
    6: "Electronics",
    7: "Electronics",
    8: "Accessories"
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      <Header />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Back to Home */}
        <Link
          href="/"
          className="text-blue-700 hover:underline mb-8 inline-block"
        >
          ← Back to Products
        </Link>

        {/* Product Detail Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-2xl border border-gray-200 shadow-sm p-6 md:p-10">

          {/* Left: Product Image */}
          <div className="bg-gray-50 rounded-xl flex items-center justify-center p-6">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[350px] object-contain"
            />
          </div>

          {/* Right: Product Information */}
          <div className="flex flex-col justify-center">

            <p className="text-sm text-gray-500 mb-2">
              {product.brand}
            </p>

            <h1 className="text-3xl font-bold text-gray-900">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mt-3">
              <span className="text-yellow-500">
                ★★★★★
              </span>

              <span className="text-sm text-gray-500">
                {product.rating} / 5
              </span>
            </div>

            <p className="text-3xl font-bold text-blue-700 mt-6">
              ₹{product.price.toLocaleString("en-IN")}
            </p>

            {/* Description */}
            <div className="mt-6">
              <h2 className="font-semibold text-gray-900 mb-2">
                Description
              </h2>

              <p className="text-gray-600 leading-7">
                {product.description || descriptions[product.id]}
              </p>
            </div>

            {/* Category */}
            <p className="mt-5 text-gray-700">
              <span className="font-semibold">Category:</span>{" "}
              {product.category || categories[product.id]}
            </p>

            {/* Quantity Selector */}
            <div className="mt-6">
              <h2 className="font-semibold mb-3">
                Quantity
              </h2>

              <div className="flex items-center gap-4">

                <button
                  onClick={() =>
                    setQuantity((q) => Math.max(1, q - 1))
                  }
                  className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100"
                >
                  −
                </button>

                <span className="text-lg font-semibold">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-100"
                >
                  +
                </button>

              </div>
            </div>

            {/* Add to Cart */}
            <button
  onClick={() =>
    addToCart({
      ...product,
      title: product.name,
      image: product.image,
      price: product.price,
    }, quantity)
  }
  className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg mt-7 transition"
>
  Add to Cart
</button>

          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mt-8">

          <h2 className="text-xl font-bold text-gray-900">
            Customer Reviews
          </h2>

          <div className="mt-4">
            <p className="text-yellow-500 text-lg">
              ★★★★★
            </p>

            <p className="text-gray-600 mt-1">
              Average Rating: {product.rating} / 5
            </p>
          </div>

        </div>

      </main>

      <Footer />

    </div>
  );
}

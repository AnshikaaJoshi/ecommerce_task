
"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import ProductList from "./ProductList";
import { products } from "@/data/products";

export default function ProductSection() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState(60000);
  const [search, setSearch] = useState("");

  // Apply search, category and price filters
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);

    const matchesPrice = product.price <= maxPrice;

    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="flex flex-col md:flex-row gap-6 lg:gap-8">

      <Sidebar
        selectedCategories={selectedCategories}
        setSelectedCategories={setSelectedCategories}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
      />

      <section className="flex-1 min-w-0">

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            All Products
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            Explore our latest collection
          </p>

          {/* Search Input */}
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full mt-4 px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />

          <p className="text-sm text-gray-500 mt-3">
            Showing {filteredProducts.length} products
          </p>
        </div>

        <ProductList products={filteredProducts} />

      </section>
    </div>
  );
}

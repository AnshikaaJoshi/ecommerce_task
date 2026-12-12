"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import ProductList from "./ProductList";
import { products } from "@/data/products";

export default function ProductSection({ search }) {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(60000);

  // Apply search, category, brand and price filters
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.brand.toLowerCase().includes(search.toLowerCase()) ||
      product.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);

    const matchesBrand =
      selectedBrands.length === 0 ||
      selectedBrands.includes(product.brand);

    const matchesPrice = product.price <= maxPrice;

    return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
  });

  return (
    <div className="flex flex-col md:flex-row gap-6 lg:gap-8">
      <Sidebar
        selectedCategories={selectedCategories}
        setSelectedCategories={setSelectedCategories}
        selectedBrands={selectedBrands}
        setSelectedBrands={setSelectedBrands}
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
          <p className="text-sm text-gray-500 mt-3">
            Showing {filteredProducts.length} products
          </p>
        </div>

        <ProductList products={filteredProducts} />
      </section>
    </div>
  );
}
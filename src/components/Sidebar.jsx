
"use client";

import { useState } from "react";

export default function Sidebar() {

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [price, setPrice] = useState(1000);

  const categories = [
    "Electronics",
    "Clothing",
    "Footwear",
    "Accessories",
    "Home & Living"
  ];

  const brands = [
    "Apple",
    "Samsung",
    "Nike",
    "Adidas",
    "Sony"
  ];

  const handleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
  };

  const handleBrand = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand)
        ? prev.filter((item) => item !== brand)
        : [...prev, brand]
    );
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedBrands([]);
    setPrice(1000);
  };

  return (
    <aside className="w-full md:w-[230px] lg:w-[260px] xl:w-[280px] shrink-0">

      <div className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm">

        {/* Heading */}
        <div className="flex items-center justify-between mb-6">

          <h2 className="text-xl font-bold text-gray-800">
            Filters
          </h2>

          <button
            onClick={clearFilters}
            className="text-sm text-blue-600 hover:underline"
          >
            Clear All
          </button>

        </div>

        {/* Category */}
        <div className="mb-7">

          <h3 className="font-semibold text-gray-800 mb-4">
            Category
          </h3>

          <div className="flex flex-col gap-3">

            {categories.map((category) => (
              <label
                key={category}
                className="flex items-center gap-3 text-sm text-gray-600 cursor-pointer"
              >

                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => handleCategory(category)}
                  className="w-4 h-4 accent-blue-600"
                />

                {category}

              </label>
            ))}

          </div>
        </div>

        <hr className="border-gray-200 mb-6" />

        {/* Price Range */}
        <div className="mb-7">

          <h3 className="font-semibold text-gray-800 mb-4">
            Price Range
          </h3>

          <input
            type="range"
            min="0"
            max="10000"
            step="100"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full accent-blue-600 cursor-pointer"
          />

          <div className="flex justify-between text-sm text-gray-600 mt-2">
            <span>₹0</span>
            <span className="font-semibold text-gray-800">
              ₹{price}
            </span>
          </div>

        </div>

        <hr className="border-gray-200 mb-6" />

        {/* Brand */}
        <div>

          <h3 className="font-semibold text-gray-800 mb-4">
            Brand
          </h3>

          <div className="flex flex-col gap-3">

            {brands.map((brand) => (
              <label
                key={brand}
                className="flex items-center gap-3 text-sm text-gray-600 cursor-pointer"
              >

                <input
                  type="checkbox"
                  checked={selectedBrands.includes(brand)}
                  onChange={() => handleBrand(brand)}
                  className="w-4 h-4 accent-blue-600"
                />

                {brand}

              </label>
            ))}

          </div>

        </div>

      </div>

    </aside>
  );
}

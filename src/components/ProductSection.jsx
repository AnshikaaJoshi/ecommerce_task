"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Sidebar from "./Sidebar";
import ProductList from "./ProductList";
import { products } from "@/data/products";

const categories = [
  "Electronics",
  "Clothing",
  "Footwear",
  "Accessories",
  "Home & Living",
];

const brands = [
  "Apple",
  "Samsung",
  "Nike",
  "Adidas",
  "Sony",
  "Canon",
  "Ray-Ban",
];

const toSlug = (value) =>
  value.toLowerCase().replace(/\s+/g, "-");

export default function ProductSection({ search }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Read selected categories from URL
  const categoryParam = searchParams.get("category");
  const selectedCategories = categoryParam
    ? categoryParam.split(",").map((slug) =>
        categories.find((category) => toSlug(category) === slug)
      ).filter(Boolean)
    : [];

  // Read selected brands from URL
  const brandParam = searchParams.get("brand");
  const selectedBrands = brandParam
    ? brandParam.split(",").map((slug) =>
        brands.find((brand) => toSlug(brand) === slug)
      ).filter(Boolean)
    : [];

  // Read maximum price from URL
  const priceParam = searchParams.get("price");
  const parsedPrice = priceParam
    ? Number(priceParam.split("-")[1])
    : 60000;

  const maxPrice = Number.isFinite(parsedPrice)
    ? parsedPrice
    : 60000;

  // Local slider value - taaki slider smooth chale, URL baar-baar na badle
  const [sliderPrice, setSliderPrice] = useState(maxPrice);

  // Jab URL se price badle (jaise Clear All pe) to slider bhi sync ho jaye
  useEffect(() => {
    setSliderPrice(maxPrice);
  }, [maxPrice]);

  // Update URL filters
  const updateFilters = ({ categories: nextCategories, brands: nextBrands, price: nextPrice }) => {
    const params = new URLSearchParams(searchParams.toString());

    if (nextCategories !== undefined) {
      if (nextCategories.length > 0) {
        params.set(
          "category",
          nextCategories.map(toSlug).join(",")
        );
      } else {
        params.delete("category");
      }
    }

    if (nextBrands !== undefined) {
      if (nextBrands.length > 0) {
        params.set(
          "brand",
          nextBrands.map(toSlug).join(",")
        );
      } else {
        params.delete("brand");
      }
    }

    if (nextPrice !== undefined) {
      if (nextPrice >= 60000) {
        params.delete("price");
      } else {
        params.set("price", `0-${nextPrice}`);
      }
    }

    const query = params.toString();

    router.replace(
      query ? `${pathname}?${query}` : pathname,
      { scroll: false }
    );
  };

  // Update category selection - turant URL update, ye fast hai
  const setSelectedCategories = (value) => {
    const nextCategories =
      typeof value === "function"
        ? value(selectedCategories)
        : value;

    updateFilters({ categories: nextCategories });
  };

  // Update brand selection - turant URL update
  const setSelectedBrands = (value) => {
    const nextBrands =
      typeof value === "function"
        ? value(selectedBrands)
        : value;

    updateFilters({ brands: nextBrands });
  };

  // Update price selection - sirf slider value badlega, URL baad me debounce se badlega
  const setMaxPrice = (value) => {
    setSliderPrice(value);
  };

  // Price slider ke rukne ke 300ms baad hi URL update karo - isi se slow fix hoga
  useEffect(() => {
    if (sliderPrice === maxPrice) return;

    const timer = setTimeout(() => {
      updateFilters({ price: sliderPrice });
    }, 300);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sliderPrice]);

  // Clear all filters together
  const clearFilters = () => {
    setSliderPrice(60000);
    updateFilters({
      categories: [],
      brands: [],
      price: 60000,
    });
  };

  // Apply search, category, brand and price filters
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes((search || "").toLowerCase().trim());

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
    <div className="flex flex-col md:flex-row gap-6 lg:gap-8 w-full min-w-0 overflow-hidden">

      <Sidebar
        selectedCategories={selectedCategories}
        setSelectedCategories={setSelectedCategories}
        selectedBrands={selectedBrands}
        setSelectedBrands={setSelectedBrands}
        maxPrice={sliderPrice}
        setMaxPrice={setMaxPrice}
        onClearFilters={clearFilters}
      />

      <section className="flex-1 min-w-0 w-full">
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
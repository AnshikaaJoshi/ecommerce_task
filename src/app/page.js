"use client";

import { useState, Suspense } from "react";
import Header from "../components/Header";
import ProductSection from "../components/ProductSection";
import Footer from "@/components/Footer";

export default function Home() {
  const [search, setSearch] = useState("");

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      {/* Header */}
      <Header
        search={search}
        setSearch={setSearch}
      />

      {/* Main Content */}
      <main className="flex-1">
        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Suspense fallback={<p className="text-center py-20 text-gray-500">Loading products...</p>}>
            <ProductSection search={search} />
          </Suspense>
        </div>
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}
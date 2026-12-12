
"use client";

import { useState } from "react";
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
          <ProductSection search={search} />
        </div>
      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}

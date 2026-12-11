
"use client";

import { useState } from "react";
import { ShoppingCart, UserRound } from "lucide-react";

export default function Header() {
  const [search, setSearch] = useState("");

  return (
    <header className="w-full bg-blue-700 text-white shadow-md">

      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">

        <div className="min-h-[76px] flex items-center justify-between gap-4">

          {/* Logo */}
          <h1 className="text-2xl md:text-3xl font-bold shrink-0">
            Whatbytes
          </h1>

          {/* Search Bar */}
          <div className="hidden sm:flex items-center bg-white rounded-lg px-4 py-2.5 w-full max-w-[600px]">

            <input
              type="text"
              placeholder="Search for products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-gray-800 outline-none text-sm"
            />

            <button className="text-blue-700 ml-2">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="w-5 h-5"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m16 16 4 4" />
              </svg>
            </button>

           

          </div>

          {/* Cart */}
          <button className="relative flex items-center gap-2 bg-blue-950 hover:bg-blue-900 px-4 py-2.5 rounded-lg shrink-0">

            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.8"
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l2 12h11l3-8H6"
              />
              <circle cx="9" cy="19" r="1" />
              <circle cx="17" cy="19" r="1" />
            </svg>

            <span className="text-sm font-semibold">Cart</span>

            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              0
            </span>

          </button>

           {/* Profile Avatar */}
          <button className="w-10 h-10 rounded-full bg-white text-blue-700 flex items-center justify-center hover:bg-gray-100">
                <UserRound size={23} />
          </button>

        </div>

        {/* Mobile Search */}
        <div className="sm:hidden pb-4">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg px-4 py-2.5 text-gray-800 outline-none"
          />
        </div>

      </div>
    </header>
  );
}

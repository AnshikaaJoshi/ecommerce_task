"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function FeaturedProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition w-full min-w-0 overflow-hidden">
      
      {/* Photo - Mobile pe 180px, Desktop pe 200px */}
      {/* Photo - Featured wale ke liye lamba */}
<Link href={`/product/${product.id}`}>
  <div className="w-full h-[260px] sm:h-[200px] overflow-hidden bg-white rounded-lg flex items-center justify-center">
    <img
      src={product.image}
      alt={product.name}
      className="w-full h-full object-contain"
    />
  </div>
</Link>

      {/* Featured Badge + Brand */}
      <div className="flex items-center gap-2 mt-3">
        <span className="text-xs font-semibold bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full">
          ★ Featured
        </span>
        <span className="text-sm text-gray-500">{product.brand}</span>
      </div>

      {/* Name */}
      <Link href={`/product/${product.id}`}>
        <h3 className="text-base font-semibold text-gray-800 mt-2 hover:text-blue-700">
          {product.name}
        </h3>
      </Link>

      {/* Price + Rating */}
      <div className="flex items-center justify-between mt-3">
        <span className="text-lg font-bold text-blue-700">
          ₹{product.price}
        </span>
        <span className="text-sm text-yellow-600">
          ★ {product.rating}
        </span>
      </div>

      {/* Button */}
      <button
        onClick={() =>
          addToCart({
            ...product,
            title: product.name,
            image: product.image,
            price: product.price,
          })
        }
        className="w-full bg-blue-700 hover:bg-blue-800 text-white py-2.5 rounded-lg mt-4 text-sm font-semibold transition"
      >
        Add to Cart
      </button>
    </div>
  );
}
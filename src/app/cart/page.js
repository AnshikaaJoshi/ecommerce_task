
"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    totalPrice,
    totalItems,
  } = useCart();

  const shipping = totalPrice > 0 ? 99 : 0;
  const grandTotal = totalPrice + shipping;

  if (cart.length === 0) {
    return (
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <ShoppingBag size={64} className="text-gray-400 mb-5" />
        <h1 className="text-3xl font-bold mb-3">Your Cart is Empty</h1>
        <p className="text-gray-500 mb-6">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Link
          href="/"
          className="bg-black text-white px-7 py-3 rounded-lg hover:bg-gray-800"
        >
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-10">
      <h1 className="text-3xl font-bold mb-2">Shopping Cart</h1>
      <p className="text-gray-500 mb-8">
        You have {totalItems} item(s) in your cart.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Products */}
        <div className="lg:col-span-2 space-y-5">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row gap-5 border rounded-xl p-4"
            >
              <div className="relative w-full sm:w-36 h-36 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.title || "Product"}
                    fill
                    sizes="144px"
                    className="object-contain p-2"
                  />
                )}
              </div>

              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-semibold">
                    {item.title}
                  </h2>
                  <p className="text-gray-500 mt-1">
                    ₹{Number(item.price).toLocaleString("en-IN")}
                  </p>
                </div>

                <div className="flex items-center justify-between mt-5">
                  {/* Quantity Controls */}
                  <div className="flex items-center border rounded-lg">
                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                      disabled={item.quantity <= 1}
                      className="p-2 disabled:opacity-40"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={16} />
                    </button>

                    <span className="px-3">{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                      className="p-2"
                      aria-label="Increase quantity"
                    >
                      <Plus size={16} />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="flex items-center gap-2 text-red-500 hover:text-red-700"
                  >
                    <Trash2 size={18} />
                    <span className="text-sm">Remove</span>
                  </button>
                </div>
              </div>

              <p className="font-bold sm:text-right">
                ₹{(Number(item.price) * item.quantity).toLocaleString("en-IN")}
              </p>
            </div>
          ))}
        </div>

        {/* Price Summary */}
        <aside className="border rounded-xl p-6 h-fit">
          <h2 className="text-xl font-bold mb-6">Order Summary</h2>

          <div className="space-y-4 text-gray-600">
            <div className="flex justify-between">
              <span>Items ({totalItems})</span>
              <span>₹{totalPrice.toLocaleString("en-IN")}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>₹{shipping}</span>
            </div>

            <div className="border-t pt-4 flex justify-between text-black font-bold text-lg">
              <span>Total</span>
              <span>₹{grandTotal.toLocaleString("en-IN")}</span>
            </div>
          </div>

          <button
            className="w-full bg-black text-white py-3 rounded-lg mt-7 hover:bg-gray-800"
            onClick={() => alert("Checkout feature coming soon!")}
          >
            Proceed to Checkout
          </button>

          <Link
            href="/"
            className="block text-center text-sm text-gray-500 mt-5 hover:text-black"
          >
            Continue Shopping
          </Link>
        </aside>
      </div>
    </main>
  );
}

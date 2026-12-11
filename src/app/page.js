
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import ProductList from "../components/ProductList";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1">

        <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">

          <div className="flex flex-col md:flex-row gap-6 lg:gap-8">

            {/* Sidebar */}
            <Sidebar />

            {/* Product Section */}
            <section className="flex-1 min-w-0">

              <div className="flex items-center justify-between mb-6">

                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    All Products
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    Explore our latest collection
                  </p>
                </div>

                {/* Sort Dropdown */}
                <select className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white outline-none">
                  <option>Featured</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Newest</option>
                </select>

              </div>

              <ProductList />

            </section>

          </div>

        </div>

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
}

import ProductCard from "./ProductCard";
import FeaturedProductCard from "./FeaturedProductCard";

export default function ProductList({ products }) {

  // Agar koi product hi na mile to ye dikhao
  if (!products || products.length === 0) {
    return (
      <div className="text-center py-16 w-full">
        <p className="text-lg font-semibold text-gray-700">
          No products found
        </p>
        <p className="text-sm text-gray-500 mt-1">
          Try a different search or clear filters
        </p>
      </div>
    );
  }

  // Separate featured product - ab filtered list se hi dhoondhega
  const featuredProduct = products.find(
    (product) => product.featured
  );

  // Get remaining products
  const regularProducts = products.filter(
    (product) => !product.featured
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full min-w-0">

      {/* Normal Product Cards */}
      {regularProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
        />
      ))}

      {/* Featured Product Card */}
      {featuredProduct && (
        <FeaturedProductCard
          key={featuredProduct.id}
          product={featuredProduct}
        />
      )}

    </div>
  );
}
import ProductCard from "./ProductCard";
import FeaturedProductCard from "./FeaturedProductCard";

export default function ProductList({ products }) {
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

  const featuredProduct = products.find((product) => product.featured);
  const regularProducts = products.filter((product) => !product.featured);

  return (
    <div className="product-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full min-w-0">
      {regularProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}

      {featuredProduct && (
        <FeaturedProductCard key={featuredProduct.id} product={featuredProduct} />
      )}
    </div>
  );
}
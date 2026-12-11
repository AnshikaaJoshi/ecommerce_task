
import ProductCard from "./ProductCard";
import FeaturedProductCard from "./FeaturedProductCard";
import { products } from "@/data/products";

export default function ProductList() {
  // Separate featured product
  const featuredProduct = products.find(
    (product) => product.featured
  );

  // Get remaining products
  const regularProducts = products.filter(
    (product) => !product.featured
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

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

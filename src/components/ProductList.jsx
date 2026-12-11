
import ProductCard from "./ProductCard";
import FeaturedProductCard from "./FeaturedProductCard";

export const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    brand: "Sony",
    price: 2499,
    rating: 4.5,
    image: "/images/headphones.jpg",
  },
  {
    id: 2,
    name: "Smart Watch",
    brand: "Samsung",
    price: 3999,
    rating: 4.3,
    image: "/images/smartwatch.jpg",
  },
  {
    id: 3,
    name: "Running Shoes",
    brand: "Nike",
    price: 2999,
    rating: 4.6,
    image: "/images/shoes.jpg",
  },
  {
    id: 4,
    name: "Laptop",
    brand: "Apple",
    price: 59999,
    rating: 4.8,
    image: "/images/laptop.jpg",
  },
  {
    id: 5,
    name: "Bluetooth Speaker",
    brand: "Sony",
    price: 1999,
    rating: 4.2,
    image: "/images/speaker.jpg",
  },
  {
    id: 6,
    name: "Smartphone",
    brand: "Samsung",
    price: 24999,
    rating: 4.7,
    image: "/images/smartphone.jpg",
    description:
      "Experience excellent performance, premium design and advanced features.",
    category: "Electronics",
    featured: true,
  },
  {
  id: 7,
  name: "Digital Camera",
  brand: "Canon",
  price: 49999,
  rating: 4.5,
  image: "/images/camera.jpg",
  category: "Electronics",
},

{
  id: 8,
  name: "Stylish Sunglasses",
  brand: "Ray-Ban",
  price: 1499,
  rating: 4.5,
  category: "Accessories",
  image: "/images/sunglasses.jpg"
}
];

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
          product={featuredProduct}
        />
      )}

    </div>
  );
}

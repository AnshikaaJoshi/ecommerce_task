
export default function FeaturedProductCard({ product }) {
  return (
    <div className="col-span-2 bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition">

      <div className="flex flex-col sm:flex-row items-center gap-5">

        {/* Product Image */}
        <div className="w-full sm:w-1/2 h-48 overflow-hidden">
  <img
    src={product.image}
    alt={product.name}
    className="w-full h-full object-contain scale-125"
  />
</div>

        {/* Product Details */}
        <div className="flex-1 w-full">

          <span className="text-xs font-semibold text-blue-700 uppercase">
            Featured Product
          </span>

          <h2 className="text-xl font-bold text-gray-800 mt-2">
            {product.name}
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            {product.brand}
          </p>

          <p className="text-2xl font-bold text-blue-700 mt-3">
            ₹{product.price}
          </p>

          <div className="text-yellow-500 mt-2">
            ★★★★★
            <span className="text-gray-500 text-sm ml-2">
              {product.rating}/5
            </span>
          </div>

          <p className="text-sm text-gray-600 mt-3">
            {product.description}
          </p>

          <p className="text-sm text-gray-500 mt-2">
            Category: {product.category}
          </p>

          <button className="w-full bg-blue-700 hover:bg-blue-800 text-white py-2.5 rounded-lg mt-4 text-sm font-semibold transition">
            Add to Cart
          </button>

        </div>
      </div>
    </div>
  );
}

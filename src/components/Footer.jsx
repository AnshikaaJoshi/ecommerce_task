
export default function Footer() {
  return (
    <footer className="w-full bg-[#062F63] text-white px-8 py-6 mt-10">

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8">

        {/* Filters */}
        <div>
          <h3 className="font-semibold text-lg mb-3">
            Filters
          </h3>

          <ul className="space-y-2 text-sm text-gray-200">
            <li><a href="#">All</a></li>
            <li><a href="#">Electronics</a></li>
            <li><a href="#">Clothing</a></li>
            <li><a href="#">Home</a></li>
          </ul>
        </div>

        {/* About Us */}
        <div>
          <h3 className="font-semibold text-lg mb-3">
            About Us
          </h3>

          <ul className="space-y-2 text-sm text-gray-200">
            <li><a href="#">About Us</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        {/* Follow Us */}
        <div>
          <h3 className="font-semibold text-lg mb-3">
            Follow Us
          </h3>

          <div className="flex gap-3">
            <a href="#" aria-label="Facebook"
              className="bg-blue-600 w-7 h-7 rounded-full flex items-center justify-center font-bold">
              f
            </a>

            <a href="#" aria-label="Twitter"
              className="bg-blue-600 w-7 h-7 rounded-full flex items-center justify-center">
              𝕏
            </a>

            <a href="#" aria-label="Instagram"
              className="bg-blue-600 w-7 h-7 rounded-full flex items-center justify-center">
              ◎
            </a>
          </div>
        </div>

      </div>

      <div className="max-w-6xl mx-auto mt-6 text-sm text-gray-200">
        © 2024 American
      </div>

    </footer>
  );
}

import { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <h1 className="text-2xl font-bold text-indigo-400">
            ShopEase
          </h1>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <a href="#" className="hover:text-indigo-400">
              Home
            </a>
            <a href="#" className="hover:text-indigo-400">
              Products
            </a>
            <a href="#" className="hover:text-indigo-400">
              Categories
            </a>
            <a href="#" className="hover:text-indigo-400">
              Cart
            </a>
            <a href="#" className="hover:text-indigo-400">
              Contact
            </a>
          </div>

          {/* Login Button */}
          <button className="hidden md:block bg-indigo-600 px-4 py-2 rounded-lg hover:bg-indigo-700">
            Login
          </button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-3xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden flex flex-col space-y-4 py-4">
            <a href="#">Home</a>
            <a href="#">Products</a>
            <a href="#">Categories</a>
            <a href="#">Cart</a>
            <a href="#">Contact</a>
            <button className="bg-indigo-600 px-4 py-2 rounded-lg">
              Login
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
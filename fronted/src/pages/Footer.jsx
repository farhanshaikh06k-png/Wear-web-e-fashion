// frontend/src/components/Footer.jsx
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div>
          <h2 className="text-4xl font-bold tracking-tighter">
            Wear<span className="text-pink-500">Web</span>
          </h2>
          <p className="text-gray-400 mt-4 leading-relaxed">
            Premium fashion for the modern individual. 
            Timeless style meets contemporary comfort.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-5 text-lg">Shop</h3>
          <ul className="space-y-3 text-gray-400">
            <li><Link to="/" className="hover:text-white">All Products</Link></li>
            <li><Link to="/cart" className="hover:text-white">Cart</Link></li>
            <li><Link to="/orders" className="hover:text-white">My Orders</Link></li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="font-semibold mb-5 text-lg">Categories</h3>
          <ul className="space-y-3 text-gray-400">
            <li><Link to="/?category=men" className="hover:text-white">Men</Link></li>
            <li><Link to="/?category=women" className="hover:text-white">Women</Link></li>
            <li><Link to="/?category=footwear" className="hover:text-white">Footwear</Link></li>
            <li><Link to="/?category=accessories" className="hover:text-white">Accessories</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-semibold mb-5 text-lg">Get in Touch</h3>
          <p className="text-gray-400">Ahmedabad, Gujarat, India</p>
          <p className="text-gray-400 mt-2">+91 79849 88900</p>
          <p className="text-gray-400 mt-1">farhanshaikh06k@gmail.com</p>

          <div className="flex gap-5 mt-6">
            <a href="https://linkedin.com" target="_blank" className="hover:text-pink-500">LinkedIn</a>
            <a href="https://github.com" target="_blank" className="hover:text-pink-500">GitHub</a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-900 py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} WearWeb. All rights reserved.
      </div>
    </footer>
  );
}
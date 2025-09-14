import React from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import logo from "../../assets/spglogo.png";

const ShoppingFooter = () => {
  return (
    <footer className="bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 text-white pt-10">
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 pb-10">
        {/* Logo + About */}
        <div>
          <Link to="/shop/home" className="flex items-center gap-3 mb-4">
            <img src={logo} alt="Logo" className="h-14 w-14" />
            <span className="text-2xl font-bold font-serif">
              Ecom<span className="text-red-300">merce</span>
            </span>
          </Link>
          <p className="text-sm">
            Discover the best products at unbeatable prices. Shop smart, live better.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/shop/home" className="hover:text-orange-200">Home</Link></li>
            <li><Link to="/shop/listing" className="hover:text-orange-200">Shop</Link></li>
            <li><Link to="/shop/about" className="hover:text-orange-200">About Us</Link></li>
            <li><Link to="/shop/contact" className="hover:text-orange-200">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-3">Contact Us</h4>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2"><Phone className="w-4 h-4" /> +977-9824213442</li>
            <li className="flex items-center gap-2"><Mail className="w-4 h-4" /> spg@ecommerce.com</li>
            <li className="flex items-center gap-2"><MapPin className="w-4 h-4" /> Kathmandu, Nepal</li>
          </ul>
        </div>

    
        <div>
          <h4 className="text-lg font-semibold mb-3">Follow Us</h4>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-200"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="hover:text-pink-200"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="hover:text-cyan-200"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>
      </div>

      <div className="bg-indigo-700 text-center text-sm py-3">
        &copy; {new Date().getFullYear()} Ecommerce by SPG. All rights reserved.
      </div>
    </footer>
  );
};

export default ShoppingFooter;

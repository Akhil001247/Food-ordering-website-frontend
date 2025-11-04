import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-10">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-heading font-bold text-amber-400 mb-4">
            Eats & Co.
          </h2>
          <p className="text-sm text-gray-400">
            Delicious food from top restaurants delivered to your doorstep.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="font-heading font-semibold text-white mb-3">Explore</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-amber-400">Home</Link></li>
            <li><Link to="/foods" className="hover:text-amber-400">Foods</Link></li>
            <li><Link to="/hotels" className="hover:text-amber-400">Hotels</Link></li>
            <li><Link to="/orders" className="hover:text-amber-400">Orders</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-heading font-semibold text-white mb-3">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>Email: 2006akhlraju2@gmail.com</li>
            <li>Phone: +91 9562169436</li>
            <li>Location: Thodupuzha,kerala, India</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="font-heading font-semibold text-white mb-3">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-amber-400"><Facebook /></a>
            <a href="#" className="hover:text-amber-400"><Instagram /></a>
            <a href="#" className="hover:text-amber-400"><Twitter /></a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-8 border-t border-gray-700 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Urban Harvest. All rights reserved.
      </div>
    </footer>
  );
}

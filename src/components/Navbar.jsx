import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import SearchBar from "./SearchBar";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, ShoppingCart, Sun, Moon } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();

  const [showSearch, setShowSearch] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  // Dark mode state
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark" ? true : false
  );

  useEffect(() => {
    if (!localStorage.getItem("theme")) localStorage.setItem("theme", "light");

    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-6">
        {/* LEFT - Logo + Links */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="text-2xl font-extrabold text-amber-500 tracking-tight"
          >
             Eats & Co.
          </Link>
          <div className="hidden md:flex items-center gap-4 text-sm font-medium">
            <Link to="/foods" className="hover:text-amber-500 transition">
              Foods
            </Link>
            <Link to="/hotels" className="hover:text-amber-500 transition">
              Hotels
            </Link>
            <Link to="/orders" className="hover:text-amber-500 transition">
              Orders
            </Link>
          </div>
        </div>

        {/* CENTER - Search (desktop) */}
        <div className="hidden md:flex flex-1 max-w-lg">
          <SearchBar />
        </div>

        {/* RIGHT - Actions */}
        <div className="flex items-center gap-4 text-sm font-medium relative">
          {/* Mobile search button */}
          <button
            className="md:hidden px-3 py-2 rounded-full hover:bg-amber-500 dark:hover:bg-amber-500"
            onClick={() => setShowSearch(true)}
          >
            🔍
          </button>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDark(!dark)}
            className="p-2 rounded-full hover:bg-amber-500 dark:hover:bg-amber-500"
          >
            {dark ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Cart */}
          <button
            onClick={() => navigate("/cart")}
            className="relative inline-flex items-center gap-1 px-3 py-2 rounded-full hover:bg-amber-500 dark:hover:bg-amber-500"
          >
            <ShoppingCart size={18} />
            <span>Cart</span>
            {items.length > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full px-2">
                {items.length}
              </span>
            )}
          </button>

          {/* Admin */}
          {user?.role === "admin" && (
            <Link
              to="/admin"
              className="flex items-center gap-1 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white font-semibold px-4 py-2 rounded-full shadow transition"
            >
              <Shield size={18} /> Admin
            </Link>
          )}

          {/* Profile / Auth */}
          {user ? (
            <div className="relative">
              {/* Avatar */}
              <button
                onClick={() => setProfileMenuOpen((prev) => !prev)}
                className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center font-semibold hover:shadow-lg transition"
              >
                {user.name?.charAt(0).toUpperCase() || "U"}
              </button>

              {/* Dropdown */}
              {profileMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border py-2 z-50">
                  <button
                    onClick={() => {
                      navigate("/profile");
                      setProfileMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-amber-100 dark:hover:bg-gray-700"
                  >
                    Profile
                  </button>
                  <button
                    onClick={() => {
                      navigate("/orders");
                      setProfileMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-amber-100 dark:hover:bg-gray-700"
                  >
                    Orders
                  </button>
                  <button
                    onClick={() => {
                      logout();
                      setProfileMenuOpen(false);
                    }}
                    className="block w-full text-left px-4 py-2 text-red-500 hover:bg-red-100 dark:hover:bg-gray-700"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="px-3 py-1 rounded-md border hover:bg-amber-500 dark:hover:bg-amber-500"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-3 py-1 rounded-md bg-amber-500 text-white hover:bg-amber-600"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile Search Drawer */}
      <AnimatePresence>
        {showSearch && (
          <>
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSearch(false)}
            />

            <motion.div
              className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 z-50 rounded-t-2xl p-4 shadow-lg"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Search</h2>
                <button
                  className="text-gray-500"
                  onClick={() => setShowSearch(false)}
                >
                  ✖
                </button>
              </div>
              <SearchBar />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}

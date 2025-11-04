import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function AdminSidebar() {
  const { pathname } = useLocation();
  const links = [
    { to: "/admin/foods", label: "Foods" },
    { to: "/admin/hotels", label: "Hotels" },
    { to: "/admin/orders", label: "Orders" },
    { to: "/admin/coupons", label: "Coupons" },
    { to: "/admin/users", label: "Users" },
  ];

  return (
    <aside className="w-60 bg-gray-100 dark:bg-gray-800 p-4 rounded-2xl shadow">
      <h2 className="text-xl font-bold mb-4">Admin Panel</h2>
      <nav className="space-y-2">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className={`block px-3 py-2 rounded ${
              pathname.startsWith(l.to)
                ? "bg-amber-400 text-black font-semibold"
                : "hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

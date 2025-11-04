// src/pages/admin/AdminDashboard.jsx
import React from "react";
import { NavLink, Outlet } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-6 space-y-4">
        <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
        <nav className="flex flex-col space-y-2">
          <NavLink
            to="foods"
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg ${
                isActive ? "bg-amber-500 text-black" : "hover:bg-gray-700"
              }`
            }
          >
            Foods
          </NavLink>
          <NavLink
            to="hotels"
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg ${
                isActive ? "bg-amber-500 text-black" : "hover:bg-gray-700"
              }`
            }
          >
            Hotels
          </NavLink>
          <NavLink
            to="coupons"
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg ${
                isActive ? "bg-amber-500 text-black" : "hover:bg-gray-700"
              }`
            }
          >
            Coupons
          </NavLink>
          <NavLink
            to="orders"
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg ${
                isActive ? "bg-amber-500 text-black" : "hover:bg-gray-700"
              }`
            }
          >
            Orders
          </NavLink>
          <NavLink
            to="users"
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg ${
                isActive ? "bg-amber-500 text-black" : "hover:bg-gray-700"
              }`
            }
          >
            Users
          </NavLink>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-gray-100 dark:bg-gray-900 p-6 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}

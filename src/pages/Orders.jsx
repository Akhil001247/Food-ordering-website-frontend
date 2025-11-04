import React, { useEffect, useState } from "react";
import api from "../api/api";
import { formatDate } from "../utils/formatDate";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get("/orders/myorders");
        setOrders(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load orders.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <p className="text-center p-6">Loading orders...</p>;
  if (error) return <p className="text-center p-6 text-red-500">{error}</p>;
  if (orders.length === 0) return <p className="text-center p-6">No orders yet.</p>;

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-gray-100">
        My Orders
      </h2>

      <div className="space-y-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-6 hover:shadow-2xl transition-shadow duration-300"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
              <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100">
                Order #{order._id.slice(-6).toUpperCase()}
              </h3>
              <span
                className={`mt-2 sm:mt-0 px-3 py-1 rounded-full font-semibold text-sm ${
                  order.status === "Delivered"
                    ? "bg-green-100 text-green-700 dark:bg-green-700 dark:text-green-100"
                    : order.status === "Processing"
                    ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-700 dark:text-yellow-100"
                    : "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-100"
                }`}
              >
                {order.status}
              </span>
            </div>

            {/* Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {order.items.map((item) => {
                // Handle deleted/missing food
                if (!item.food) {
                  return (
                    <div
                      key={item._id}
                      className="flex items-center gap-3 bg-gray-100 dark:bg-gray-700 p-3 rounded-lg"
                    >
                      <div className="w-20 h-20 bg-gray-300 flex items-center justify-center rounded-lg text-sm text-gray-600">
                        Deleted
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 dark:text-gray-100">
                          Item removed
                        </p>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={item._id}
                    className="flex items-center gap-3 bg-gray-50 dark:bg-gray-700 p-3 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
                  >
                    <img
                      src={
                        item.food.image?.startsWith("/uploads")
                          ? `${import.meta.env.VITE_API_URL}${item.food.image}`
                          : item.food.image
                      }
                      alt={item.food.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-gray-100">
                        {item.food.name}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-300">
                        Qty: {item.qty} × ₹{item.food.price.toFixed(2)}
                      </p>
                      <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                        Subtotal: ₹{(item.qty * item.food.price).toFixed(2)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <div className="flex flex-col sm:flex-row justify-between mt-4 items-start sm:items-center gap-2">
              <div className="text-sm text-gray-500 dark:text-gray-300">
                Ordered on {formatDate(order.createdAt)}
              </div>
              <div className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Total: ₹{order.totalPrice.toFixed(2)}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

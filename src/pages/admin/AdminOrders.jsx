import React, { useEffect, useState } from "react";
import api from "../../api/api";
import { toast } from "react-toastify";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [revenue, setRevenue] = useState(0);

  const fetchOrders = async () => {
    try {
      const { data } = await api.get("/orders");
      setOrders(data);

      // revenue calculation
      const total = data.reduce((sum, o) => sum + o.totalPrice, 0);
      setRevenue(total);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}`, { status });
      toast.success("Order status updated");
      fetchOrders();
    } catch (err) {
      toast.error("Failed to update status");
    }
  };

  // helper to format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + " " + date.toLocaleTimeString();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Manage Orders</h1>

      <div className="mb-6 bg-white p-4 rounded-2xl shadow dark:bg-gray-800">
        <p className="text-lg font-semibold">
          Total Revenue: ₹{revenue.toFixed(2)}
        </p>
        <p>Total Orders: {orders.length}</p>
      </div>

      <div className="overflow-x-auto bg-white rounded-2xl shadow dark:bg-gray-800">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-700">
              <th className="p-2 text-left">Order ID</th>
              <th className="p-2">User</th>
              <th className="p-2">Items</th>
              <th className="p-2">Total</th>
              <th className="p-2">Status</th>
              <th className="p-2">Date</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o._id} className="border-t">
                <td className="p-2 text-sm">{o._id}</td>
                <td className="p-2">{o.user?.name || "Unknown"}</td>
                <td className="p-2">
                  {o.items.map((it, idx) => (
                    <div key={idx} className="text-sm">
                      {it.food?.name} × {it.qty}
                    </div>
                  ))}
                </td>
                <td className="p-2 font-semibold">₹{o.totalPrice}</td>
                <td className="p-2">{o.status}</td>
                <td className="p-2">{formatDate(o.createdAt)}</td>
                <td className="p-2">
                  <select
                    value={o.status}
                    onChange={(e) => updateStatus(o._id, e.target.value)}
                    className="border p-1 rounded dark:bg-gray-700"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Preparing">Preparing</option>
                    <option value="Out for delivery">Out for delivery</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

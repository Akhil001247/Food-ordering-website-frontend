import React, { useEffect, useState } from "react";
import api from "../../api/api";
import { toast } from "react-toastify";

export default function AdminCoupons() {
  const [coupons, setCoupons] = useState([]);
  const [form, setForm] = useState({
    code: "",
    discountType: "percentage", // default value
    discountValue: "",
    expiryDate: "",
    minOrderValue: "",
    isActive: true,
  });
  const [editing, setEditing] = useState(null);

  // Fetch all coupons
  const fetchCoupons = async () => {
    try {
      const { data } = await api.get("/coupons");
      setCoupons(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch coupons");
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Submit form (create or update)
  const submit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        code: form.code,
        discountType: form.discountType,
        discountValue: Number(form.discountValue),
        expiryDate: form.expiryDate,
        minOrderValue: form.minOrderValue ? Number(form.minOrderValue) : 0,
        isActive: form.isActive,
      };

      if (editing) {
        await api.put(`/coupons/${editing}`, payload);
        toast.success("Coupon updated");
      } else {
        await api.post("/coupons", payload);
        toast.success("Coupon added");
      }

      // Reset form
      setForm({
        code: "",
        discountType: "percentage",
        discountValue: "",
        expiryDate: "",
        minOrderValue: "",
        isActive: true,
      });
      setEditing(null);
      fetchCoupons();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Error saving coupon");
    }
  };

  // Edit coupon
  const editCoupon = (c) => {
    setForm({
      code: c.code,
      discountType: c.discountType,
      discountValue: c.discountValue,
      expiryDate: c.expiryDate?.substring(0, 10),
      minOrderValue: c.minOrderValue || "",
      isActive: c.isActive,
    });
    setEditing(c._id);
  };

  // Delete coupon
  const deleteCoupon = async (id) => {
    if (!window.confirm("Delete this coupon?")) return;
    try {
      await api.delete(`/coupons/${id}`);
      toast.success("Coupon deleted");
      fetchCoupons();
    } catch (err) {
      toast.error("Delete failed");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Manage Coupons</h1>

      {/* Form */}
      <form onSubmit={submit} className="bg-white p-4 rounded-2xl shadow mb-6 space-y-3 dark:bg-gray-800">
        <input
          name="code"
          placeholder="Coupon Code"
          value={form.code}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <select
          name="discountType"
          value={form.discountType}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          <option value="percentage">Percentage</option>
          <option value="fixed">Fixed</option>
        </select>

        <input
          name="discountValue"
          type="number"
          placeholder="Discount Value"
          value={form.discountValue}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          name="expiryDate"
          type="date"
          value={form.expiryDate}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          name="minOrderValue"
          type="number"
          placeholder="Minimum Order Value (optional)"
          value={form.minOrderValue}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <label className="flex items-center space-x-2">
          <input
            type="checkbox"
            name="isActive"
            checked={form.isActive}
            onChange={handleChange}
          />
          <span>Active</span>
        </label>

        <button className="bg-amber-400 px-4 py-2 rounded-full">
          {editing ? "Update" : "Add"} Coupon
        </button>
      </form>

      {/* Table */}
      <div className="overflow-x-auto bg-white rounded-2xl shadow dark:bg-gray-800">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-800">
              <th className="p-2 text-left">Code</th>
              <th className="p-2">Type</th>
              <th className="p-2">Discount</th>
              <th className="p-2">Min Order</th>
              <th className="p-2">Expiry</th>
              <th className="p-2">Active</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {coupons.map((c) => (
              <tr key={c._id} className="border-t">
                <td className="p-2">{c.code}</td>
                <td className="p-2">{c.discountType}</td>
                <td className="p-2">{c.discountValue}</td>
                <td className="p-2">{c.minOrderValue || 0}</td>
                <td className="p-2">{new Date(c.expiryDate).toLocaleDateString()}</td>
                <td className="p-2">{c.isActive ? "Yes" : "No"}</td>
                <td className="p-2 space-x-2">
                  <button onClick={() => editCoupon(c)} className="px-2 py-1 border rounded">
                    Edit
                  </button>
                  <button
                    onClick={() => deleteCoupon(c._id)}
                    className="px-2 py-1 border rounded text-red-500"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

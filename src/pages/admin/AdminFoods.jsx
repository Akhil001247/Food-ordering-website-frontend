import React, { useEffect, useState } from "react";
import api from "../../api/api";
import { toast } from "react-toastify";

export default function AdminFoods() {
  const [foods, setFoods] = useState([]);
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    _id: null,
    name: "",
    description: "",
    price: "",
    stock: "",
    image: null,
    hotel: "",
  });

  // Fetch foods
  const fetchFoods = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/foods");
      if (Array.isArray(data.foods)) setFoods(data.foods);
      else setFoods([]);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch foods");
    } finally {
      setLoading(false);
    }
  };

  // Fetch hotels
  const fetchHotels = async () => {
    try {
      const { data } = await api.get("/hotels");
      if (Array.isArray(data.hotels)) setHotels(data.hotels);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch hotels");
    }
  };

  useEffect(() => {
    fetchFoods();
    fetchHotels();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") setFormData({ ...formData, image: files[0] });
    else setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = new FormData();
    form.append("name", formData.name);
    form.append("description", formData.description);
    form.append("price", formData.price);
    form.append("stock", formData.stock);
    form.append("hotel", formData.hotel);
    if (formData.image) form.append("image", formData.image);

    try {
      if (formData._id) {
        await api.put(`/foods/${formData._id}`, form, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Food updated successfully");
      } else {
        await api.post("/foods", form, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Food added successfully");
      }
      setFormData({
        _id: null,
        name: "",
        description: "",
        price: "",
        stock: "",
        image: null,
        hotel: "",
      });
      fetchFoods();
    } catch (err) {
      console.error(err);
      toast.error("Failed to save food");
    }
  };

  const handleEdit = (food) => {
    setFormData({
      _id: food._id,
      name: food.name,
      description: food.description,
      price: food.price,
      stock: food.stock,
      image: null,
      hotel: food.hotel?._id || "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this food?")) return;
    try {
      await api.delete(`/foods/${id}`);
      toast.success("Food deleted successfully");
      fetchFoods();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete food");
    }
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Manage Foods</h1>

      {/* Add/Edit Form */}
      <div className="mb-6 bg-white p-4 rounded-2xl shadow dark:bg-gray-600">
        <h2 className="text-xl font-semibold mb-3">
          {formData._id ? "Edit Food" : "Add New Food"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
          <input
            type="number"
            name="stock"
            placeholder="Stock"
            value={formData.stock}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          />
          <input
            type="file"
            name="image"
            onChange={handleChange}
            className="border p-2 rounded w-full"
          />
          <select
            name="hotel"
            value={formData.hotel}
            onChange={handleChange}
            required
            className="border p-2 rounded w-full"
          >
            <option value="">Select Hotel</option>
            {hotels.map((h) => (
              <option key={h._id} value={h._id}>
                {h.name}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="bg-amber-600 text-white p-2 rounded"
          >
            {formData._id ? "Update Food" : "Add Food"}
          </button>
        </form>
      </div>

      {/* Foods Table */}
      <div className="overflow-x-auto bg-white rounded-2xl shadow dark:bg-gray-700">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-600">
              <th className="p-2 text-left">Name</th>
              <th className="p-2">Price</th>
              <th className="p-2">Stock</th>
              <th className="p-2">Hotel</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} className="p-4 text-center">
                  Loading...
                </td>
              </tr>
            ) : foods.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-4 text-center">
                  No foods found
                </td>
              </tr>
            ) : (
              foods.map((f) => (
                <tr key={f._id} className="border-t">
                  
                  <td className="p-2">{f.name}</td>
                  <td className="p-2">₹{f.price}</td>
                  <td className="p-2">{f.stock}</td>
                  <td className="p-2">{f.hotel?.name || "N/A"}</td>
                  <td className="p-2 space-x-2">
                    <button
                      className="bg-yellow-400 p-1 rounded"
                      onClick={() => handleEdit(f)}
                    >
                      Edit
                    </button>
                    <button
                      className="bg-red-500 p-1 rounded-lg text-white "
                      onClick={() => handleDelete(f._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from "react";
import api from "../../api/api";
import { toast } from "react-toastify";

export default function AdminHotels() {
  const [hotels, setHotels] = useState([]);
  const [form, setForm] = useState({
    name: "",
    address: "",
    city: "",
    pincode: "",
    state: "",
    contact: "",
    image: null,
  });
  const [editing, setEditing] = useState(null);

  const fetchHotels = async () => {
    try {
      const { data } = await api.get("/hotels");
      if (Array.isArray(data)) {
        setHotels(data);
      } else if (Array.isArray(data.hotels)) {
        setHotels(data.hotels);
      } else {
        setHotels([]);
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch hotels");
    }
  };

  useEffect(() => {
    fetchHotels();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) setForm({ ...form, [name]: files[0] });
    else setForm({ ...form, [name]: value });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();

      // Combine Address + City into `location` for backend
      formData.append("name", form.name);
      formData.append("location", `${form.address}, ${form.city}`);
      formData.append("state", form.state);
      formData.append("pincode", form.pincode);
      formData.append("contact", form.contact);
      if (form.image) formData.append("image", form.image);

      if (editing) {
        await api.put(`/hotels/${editing}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Hotel updated");
      } else {
        await api.post("/hotels", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Hotel added");
      }

      setForm({
        name: "",
        address: "",
        city: "",
        pincode: "",
        state: "",
        contact: "",
        image: null,
      });
      setEditing(null);
      fetchHotels();
    } catch (err) {
      toast.error(err?.response?.data?.message || "Error saving hotel");
    }
  };

  const editHotel = (h) => {
    const [address = "", city = ""] = (h.location || "").split(", ");
    setForm({
      name: h.name,
      address,
      city,
      pincode: h.pincode || "",
      state: h.state || "",
      contact: h.contact || "",
      image: null,
    });
    setEditing(h._id);
  };

  const deleteHotel = async (id) => {
    if (!window.confirm("Delete this hotel?")) return;
    try {
      await api.delete(`/hotels/${id}`);
      toast.success("Hotel deleted");
      fetchHotels();
    } catch {
      toast.error("Delete failed");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Manage Hotels</h1>

      {/* Form */}
      <form
        onSubmit={submit}
        className="bg-white dark:bg-gray-700 p-4 rounded-2xl shadow mb-6 space-y-3"
      >
        <input
          name="name"
          placeholder="Hotel Name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          name="pincode"
          placeholder="Pincode"
          value={form.pincode}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          name="state"
          placeholder="State"
          value={form.state}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          name="contact"
          placeholder="Contact Number"
          value={form.contact}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={handleChange}
          className="w-full"
        />

        <button
          type="submit"
          className="bg-amber-500 text-white px-4 py-2 rounded-full hover:bg-amber-600"
        >
          {editing ? "Update Hotel" : "Add Hotel"}
        </button>
      </form>

      {/* Hotel Table */}
      <div className="overflow-x-auto bg-white dark:bg-gray-700 rounded-2xl shadow">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-800">
              <th className="p-2 text-left">Hotel Name</th>
              <th className="p-2">Location</th>
              <th className="p-2">State</th>
              <th className="p-2">Pincode</th>
              <th className="p-2">Contact</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(hotels) && hotels.length > 0 ? (
              hotels.map((h) => (
                <tr key={h._id} className="border-t">
                  <td className="p-2">{h.name}</td>
                  <td className="p-2">{h.location}</td>
                  <td className="p-2">{h.state}</td>
                  <td className="p-2">{h.pincode}</td>
                  <td className="p-2">{h.contact}</td>
                  <td className="p-2 space-x-2">
                    <button
                      onClick={() => editHotel(h)}
                      className="px-2 py-1 border rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteHotel(h._id)}
                      className="px-2 py-1 border rounded text-red-500"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-4 text-center text-gray-500">
                  No hotels found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

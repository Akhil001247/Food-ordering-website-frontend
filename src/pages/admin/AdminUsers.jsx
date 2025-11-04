import React, { useEffect, useState } from "react";
import api from "../../api/api";
import { toast } from "react-toastify";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // fetch users
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/users"); // GET /api/users
      setUsers(data);
    } catch (err) {
      console.error(err);
      toast.error(
        err.response?.data?.message || "Failed to fetch users"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // toggle role
  const toggleRole = async (u) => {
    try {
      const newRole = u.is_admin ? false : true; // boolean for backend
      await api.put(`/users/${u._id}`, { is_admin: newRole });
      toast.success(`Role updated to ${newRole ? "admin" : "user"}`);
      fetchUsers();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update role");
    }
  };

  // delete user
  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await api.delete(`/users/${id}`);
      toast.success("User deleted");
      fetchUsers();
    } catch (err) {
      console.error(err);
      toast.error("Delete failed");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Manage Users</h1>

      {loading ? (
        <p>Loading users...</p>
      ) : (
        <div className="overflow-x-auto bg-white rounded-2xl shadow dark:bg-gray-800">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 dark:bg-gray-700">
                <th className="p-2 text-left">Name</th>
                <th className="p-2">Email</th>
                <th className="p-2">Role</th>
                <th className="p-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-t">
                  <td className="p-2">{u.name}</td>
                  <td className="p-2">{u.email}</td>
                  <td className="p-2">{u.is_admin ? "admin" : "user"}</td>
                  <td className="p-2 space-x-2">
                    <button
                      onClick={() => toggleRole(u)}
                      className="px-2 py-1 border rounded"
                    >
                      {u.is_admin ? "Make User" : "Make Admin"}
                    </button>
                    <button
                      onClick={() => deleteUser(u._id)}
                      className="px-2 py-1 border rounded text-red-500"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {users.length === 0 && (
                <tr>
                  <td colSpan="4" className="text-center p-4">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

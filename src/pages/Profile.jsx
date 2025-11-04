import React, { useEffect, useState } from "react";
import api from "../api/api";
import { useAuth } from "../context/AuthContext";
import { FaUser, FaEnvelope, FaIdBadge } from "react-icons/fa";

export default function Profile() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get("/auth/profile");
        setProfile(data);
      } catch (err) {
        console.error(err);
        setError("Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  if (loading) return <p className="text-center p-6">Loading profile...</p>;
  if (error) return <p className="text-center p-6 text-red-500">{error}</p>;
  if (!profile) return <p className="text-center p-6">Profile not found.</p>;

  return (
    <div className="flex justify-center items-center py-10 bg-gray-100 dark:bg-gray-900 min-h-screen">
      <div className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-8 w-full max-w-lg">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-amber-400 flex items-center justify-center text-white text-2xl font-bold">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{user?.name}</h2>
            <p className="text-gray-500 dark:text-gray-300 capitalize">{user?.role}</p>
          </div>
        </div>

        {/* Profile Details */}
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg shadow-sm">
            <FaUser className="text-amber-500 text-xl" />
            <div>
              <p className="text-gray-500 dark:text-gray-300 text-sm">Full Name</p>
              <p className="text-gray-900 dark:text-gray-100 font-semibold">{user?.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg shadow-sm">
            <FaEnvelope className="text-amber-500 text-xl" />
            <div>
              <p className="text-gray-500 dark:text-gray-300 text-sm">Email</p>
              <p className="text-gray-900 dark:text-gray-100 font-semibold">{user?.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg shadow-sm">
            <FaIdBadge className="text-amber-500 text-xl" />
            <div>
              <p className="text-gray-500 dark:text-gray-300 text-sm">Role</p>
              <p className="text-gray-900 dark:text-gray-100 font-semibold">{user?.role}</p>
            </div>
          </div>
        </div>

        {/* Optional: Edit Profile Button */}
        <div className="mt-6 text-center">
          <button className="bg-amber-500 hover:bg-amber-600 text-white font-semibold px-6 py-2 rounded-full transition">
            Edit Profile
          </button>
        </div>
      </div>
    </div>
  );
}

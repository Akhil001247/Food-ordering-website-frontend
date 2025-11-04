import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user } = useAuth();

  // Not logged in → redirect to login
  if (!user) return <Navigate to="/login" replace />;

  // Logged in but not admin → block adminOnly routes
  if (adminOnly && user.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  // Authorized → render page
  return children;
}

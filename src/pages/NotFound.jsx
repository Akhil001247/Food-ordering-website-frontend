import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold mb-4">404 — Page not found</h1>
      <Link to="/" className="text-amber-500">Go home</Link>
    </div>
  );
}

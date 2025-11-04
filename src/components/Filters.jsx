import React from "react";

export default function Filters({ filters, setFilters }) {
  const update = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-4 mb-4 flex flex-wrap gap-4">
      {/* Veg / Non-Veg */}
      <select
        value={filters.type}
        onChange={(e) => update("type", e.target.value)}
        className="border p-2 rounded font-medium 
                   bg-gray-100 dark:bg-gray-700 
                   text-gray-900 dark:text-white 
                   focus:ring-2 focus:ring-amber-400"
      >
        <option value="">All</option>
        <option value="veg">Veg</option>
        <option value="non-veg">Non-Veg</option>
      </select>

      {/* Cuisine */}
      <select
        value={filters.cuisine}
        onChange={(e) => update("cuisine", e.target.value)}
        className="border p-2 rounded font-medium 
                   bg-gray-100 dark:bg-gray-700 
                   text-gray-900 dark:text-white 
                   focus:ring-2 focus:ring-amber-400"
      >
        <option value="">All cuisines</option>
        <option value="Indian">Indian</option>
        <option value="Chinese">Chinese</option>
        <option value="Italian">Italian</option>
        <option value="Continental">Continental</option>
      </select>

      {/* Price sort */}
      <select
        value={filters.sort}
        onChange={(e) => update("sort", e.target.value)}
        className="border p-2 rounded font-medium 
                   bg-gray-100 dark:bg-gray-700 
                   text-gray-900 dark:text-white 
                   focus:ring-2 focus:ring-amber-400"
      >
        <option value="">Sort</option>
        <option value="low-high">Price: Low → High</option>
        <option value="high-low">Price: High → Low</option>
        <option value="popular">Popularity</option>
      </select>
    </div>
  );
}

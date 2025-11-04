import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState({ foods: [], hotels: [] });
  const navigate = useNavigate();

  const fetchResults = async () => {
    if (!query.trim()) return;
    try {
      const { data } = await api.get(`/search?q=${query}`);
      setResults(data);
    } catch (err) {
      console.error("Search failed:", err);
    }
  };

  const handleSelect = (type, id) => {
    setQuery("");
    setResults({ foods: [], hotels: [] });
    navigate(`/${type}/${id}`);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchResults();
  };

  return (
    <div className="relative w-full">
      <form onSubmit={handleSubmit} className="flex">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search foods or hotels..."
          className="flex-1 px-4 py-2 rounded-l-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-amber-400 dark:bg-gray-800 dark:text-white"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-amber-400 text-black font-semibold rounded-r-full hover:bg-amber-500"
        >
          Search
        </button>
      </form>

      {/* Dropdown results */}
      {query && (results.foods.length > 0 || results.hotels.length > 0) && (
        <div className="absolute top-full mt-1 w-full bg-white dark:bg-gray-800 shadow-lg rounded-xl z-50 max-h-64 overflow-y-auto">
          {results.foods.map((food) => (
            <div
              key={food._id}
              onClick={() => handleSelect("foods", food._id)}
              className="px-4 py-2 hover:bg-amber-100 dark:hover:bg-gray-700 cursor-pointer"
            >
              🍽 {food.name}
            </div>
          ))}

          {results.hotels.map((hotel) => (
            <div
              key={hotel._id}
              onClick={() => handleSelect("hotels", hotel._id)}
              className="px-4 py-2 hover:bg-amber-100 dark:hover:bg-gray-700 cursor-pointer"
            >
              🏨 {hotel.name}
            </div>
          ))}

          {results.foods.length === 0 && results.hotels.length === 0 && (
            <div className="px-4 py-2 text-gray-500">No results found</div>
          )}
        </div>
      )}
    </div>
  );
}

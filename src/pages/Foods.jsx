import React, { useEffect, useState } from "react";
import api from "../api/api";
import { useCart } from "../context/CartContext";
import FoodCard from "../components/FoodCard";
import Pagination from "../components/Pagination";

export default function Foods() {
  const [foods, setFoods] = useState([]);
  const { addToCart } = useCart();
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [append, setAppend] = useState(false); // toggle for Load More style

  const limit = 12; // items per page

  const fetchFoods = async (pageNumber = 1, appendMode = false) => {
    setLoading(true);
    try {
      const { data } = await api.get(`/foods?page=${pageNumber}&limit=${limit}`);
      setFoods((prev) =>
        appendMode ? [...prev, ...data.foods] : data.foods || []
      );
      setPages(data.pages || 1);
      setPage(data.page || 1);
    } catch (err) {
      console.error("Failed to fetch foods:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods(page, append);
  }, [page]);

  // Handle Load More click
  const handleLoadMore = () => {
    if (page < pages) {
      setAppend(true);
      setPage(page + 1);
    }
  };

  // Reset append mode if user navigates via Pagination
  const handlePageChange = (p) => {
    setAppend(false);
    setPage(p);
  };

  return (
    <div className="p-4 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100">All Foods</h2>

      {foods.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {foods.map((food) => (
            <FoodCard key={food._id} food={food} onAdd={addToCart} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 dark:text-gray-300 text-center py-10">
          No foods available.
        </p>
      )}

      {/* Pagination */}
      {pages > 1 && (
        <div className="mt-8 flex flex-col items-center space-y-4">
          <Pagination page={page} pages={pages} onPageChange={handlePageChange} />

          {/* Load More button */}
          {page < pages && (
            <button
              onClick={handleLoadMore}
              disabled={loading}
              className="px-6 py-2 bg-yellow-600 text-white rounded-xl hover:bg-yellow-700 transition disabled:opacity-50"
            >
              {loading ? "Loading..." : "Load More"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

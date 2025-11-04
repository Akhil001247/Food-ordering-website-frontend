import React, { useEffect, useState } from "react";
import api from "../api/api";
import HotelCard from "../components/HotelCard";
import Filters from "../components/Filters";

export default function Hotels() {
  const [hotels, setHotels] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filters, setFilters] = useState({
    type: "",
    cuisine: "",
    sort: "",
  });

  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(false);

  const fetchHotels = async (pageNumber = 1) => {
  setLoading(true);
  try {
    const { data } = await api.get(`/hotels?pageNumber=${pageNumber}`);
    setHotels((prev) => {
      const merged = [...prev, ...data.hotels];
      // ✅ remove duplicates by _id
      const unique = merged.filter(
        (h, index, self) => index === self.findIndex((x) => x._id === h._id)
      );
      return unique;
    });
    setPage(data.page);
    setPages(data.pages);
  } catch (err) {
    console.error("Error fetching hotels:", err);
  } finally {
    setLoading(false);
  }
};


  // Load first page
  useEffect(() => {
    fetchHotels(1);
  }, []);

  // Apply filters whenever hotels or filters change
  useEffect(() => {
    let list = [...hotels];

    if (filters.type) {
      list = list.filter(
        (h) => h.type?.toLowerCase() === filters.type.toLowerCase()
      );
    }

    if (filters.cuisine) {
      list = list.filter(
        (h) => h.cuisine?.toLowerCase() === filters.cuisine.toLowerCase()
      );
    }

    if (filters.sort === "low-high") {
      list.sort((a, b) => a.avgPrice - b.avgPrice);
    } else if (filters.sort === "high-low") {
      list.sort((a, b) => b.avgPrice - a.avgPrice);
    } else if (filters.sort === "popular") {
      list.sort((a, b) => b.rating - a.rating);
    }

    setFiltered(list);
  }, [filters, hotels]);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Hotels & Restaurants</h1>
      <Filters filters={filters} setFilters={setFilters} />

      {filtered.length === 0 ? (
        <p>No hotels found</p>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((h) => (
              <HotelCard key={h._id} hotel={h} />
            ))}
          </div>

          {/* Load More button */}
          {page < pages && (
            <div className="text-center mt-6">
              <button
                onClick={() => fetchHotels(page + 1)}
                disabled={loading}
                className="px-6 py-2 bg-yellow-600 text-white rounded-xl hover:bg-yellow-700 transition disabled:opacity-50"
              >
                {loading ? "Loading..." : "Load More"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

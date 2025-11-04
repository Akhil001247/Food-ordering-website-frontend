import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import { useCart } from "../context/CartContext";
import FoodCard from "../components/FoodCard";
import { Star, MapPin, Phone, Tag } from "lucide-react";

// Suggest foods excluding current ones
function suggestFoodsByCategory(allFoods, currentFoodIds = [], limit = 4) {
  return allFoods.filter((f) => !currentFoodIds.includes(f._id)).slice(0, limit);
}

export default function HotelDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [hotel, setHotel] = useState(null);
  const [foods, setFoods] = useState([]);
  const [filteredFoods, setFilteredFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [filterType, setFilterType] = useState("all");
  const [sortBy, setSortBy] = useState("");

  // Fetch hotel and foods
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/hotels/${id}`);
        setHotel(data.hotel);

        const foodsArray = Array.isArray(data.foods) ? data.foods : [];
        const sanitizedFoods = foodsArray.map((f) => ({
          ...f,
          isVeg: f.isVeg ?? false,
          price: f.price ?? 0,
          rating: f.rating ?? 0,
        }));

        setFoods(sanitizedFoods);
        setFilteredFoods(sanitizedFoods);
      } catch (err) {
        console.error(err);
        setError("Failed to load hotel or foods.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  // Filter and sort foods safely
  useEffect(() => {
    let updated = [...foods];

    if (filterType === "veg") updated = updated.filter((f) => f.isVeg === true);
    else if (filterType === "nonveg") updated = updated.filter((f) => f.isVeg === false);

    if (sortBy === "priceLow") updated.sort((a, b) => a.price - b.price);
    else if (sortBy === "priceHigh") updated.sort((a, b) => b.price - a.price);
    else if (sortBy === "rating") updated.sort((a, b) => b.rating - a.rating);

    setFilteredFoods(updated);
  }, [filterType, sortBy, foods]);

  const handleAddToCart = (food) => addToCart(food);

  if (loading) return <div className="p-6 text-center">Loading...</div>;
  if (error) return <div className="p-6 text-center text-red-500">{error}</div>;
  if (!hotel) return <div className="p-6 text-center">Hotel not found</div>;

  const imageUrl = hotel.image?.startsWith("/uploads")
    ? `${import.meta.env.VITE_API_URL}${hotel.image}`
    : hotel.image;

  const currentFoodIds = filteredFoods.map((f) => f._id);
  const suggestedFoods = suggestFoodsByCategory(foods, currentFoodIds, 4);

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating - fullStars >= 0.5;
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={18}
        className={
          i < fullStars
            ? "text-yellow-500 fill-yellow-500"
            : i === fullStars && halfStar
            ? "text-yellow-300 fill-yellow-300"
            : "text-gray-300"
        }
      />
    ));
  };

  return (
    <div className="max-w-5xl mx-auto p-4">
      {/* Hotel Detail Card */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden mb-6 md:flex">
        {/* Hotel Image */}
        <div className="md:w-1/3 h-64 md:h-80 overflow-hidden bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={hotel.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-gray-400">No Image</div>
          )}
        </div>

        {/* Hotel Info */}
        <div className="md:w-2/3 p-6 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-yellow-700 mb-2">
              {hotel.name}
            </h1>

            {/* Ratings */}
            <div className="flex items-center gap-2 mb-4">
              {renderStars(hotel.rating || 0)}
              <span className="text-gray-600 dark:text-gray-300 text-sm">
                {hotel.rating?.toFixed(1) || 0} Stars
              </span>
            </div>

            {/* Hotel Details */}
            <div className="space-y-2 text-gray-700 dark:text-gray-300">
              <p className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-yellow-600" />
                <span>
                  <strong>Address:</strong> {hotel.address || "-"}
                </span>
              </p>

              <p className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-yellow-600" />
                <span>
                  <strong>City:</strong> {hotel.city || "-"}
                </span>
              </p>

              <p className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-yellow-600" />
                <span>
                  <strong>State:</strong> {hotel.state || "-"}
                </span>
              </p>

              <p className="flex items-center gap-2">
                <Tag className="w-5 h-5 text-yellow-600" />
                <span>
                  <strong>Pincode:</strong> {hotel.pincode || "-"}
                </span>
              </p>

              <p className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-yellow-600" />
                <span>
                  <strong>Contact:</strong> {hotel.contact || "-"}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Sort */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="p-2 border rounded-lg"
        >
          <option value="all">All</option>
          <option value="veg">Veg Only</option>
          <option value="nonveg">Non-Veg Only</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="p-2 border rounded-lg"
        >
          <option value="">Sort By</option>
          <option value="priceLow">Price: Low → High</option>
          <option value="priceHigh">Price: High → Low</option>
          <option value="rating">Rating: High → Low</option>
        </select>
      </div>

      {/* Foods Section */}
      <h2 className="text-xl font-semibold mb-4">Menu</h2>
      {filteredFoods.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {filteredFoods.map((f) => (
            <FoodCard key={f._id} food={f} onAdd={handleAddToCart} />
          ))}
        </div>
      ) : foods.length > 0 ? (
        <p className="text-gray-500">No foods match your filter.</p>
      ) : (
        <p className="text-gray-500">No foods available for this hotel.</p>
      )}

      {/* Suggested Foods */}
      {suggestedFoods.length > 0 && (
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">You may also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {suggestedFoods.map((f) => (
              <FoodCard key={f._id} food={f} onAdd={handleAddToCart} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

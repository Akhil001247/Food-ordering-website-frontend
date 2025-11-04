import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import { useCart } from "../context/CartContext";
import FoodCard from "../components/FoodCard";
import FoodReviews from "../components/FoodReviews";
import { Star, Store } from "lucide-react";

export default function FoodDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [food, setFood] = useState(null);
  const [allFoods, setAllFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [averageRating, setAverageRating] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError("");
      try {
        const { data } = await api.get(`/foods/${id}`);
        setFood(data);

        // Fetch related foods from same hotel
        const res = await api.get(`/foods?hotel=${data.hotel?._id || data.hotel}`);
        setAllFoods(Array.isArray(res.data.foods) ? res.data.foods : []);
      } catch (err) {
        console.error(err);
        setError("Food not found or failed to load data.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleAddToCart = (f) => addToCart(f);

  if (loading) return <p className="text-center p-6">Loading...</p>;
  if (error) return <p className="text-center p-6 text-red-500">{error}</p>;
  if (!food) return <p className="text-center p-6">Food not found</p>;

  const imageUrl = food.image?.startsWith("/uploads")
    ? `${import.meta.env.VITE_API_URL}${food.image}`
    : food.image;

  const suggestedFoods = allFoods
    .filter(f => f._id !== food._id && f.category === food.category)
    .slice(0, 4);

  const renderStars = () => {
    const fullStars = Math.floor(averageRating);
    const halfStar = averageRating - fullStars >= 0.5;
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
    <div className="max-w-4xl mx-auto p-4">
      {/* Food Details */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6 mb-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="w-full md:w-1/3 h-64 rounded-lg overflow-hidden bg-gray-100">
            {imageUrl ? (
              <img src={imageUrl} alt={food.name} className="object-cover w-full h-full" />
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400">No image</div>
            )}
          </div>

          <div className="flex-1 flex flex-col justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 text-yellow-700">{food.name}</h1>
              <p className="text-gray-900 mb-2 dark:text-white">{food.description}</p>

              {/* Hotel Name */}
              <p className="text-gray-700 flex items-center gap-2 mb-2 font-bold dark:text-white">
                <Store className="w-5 h-5 text-amber-600" />
                <strong>Hotel:</strong>{" "}
                {food.hotel?.name || "Unknown Hotel"}
              </p>

              {/* Stock */}
              <p className="text-green-500 mb-3">
                <strong>Stock:</strong>{" "}
                {food.stock > 0 ? `${food.stock} available` : "Out of stock"}
              </p>

              {/* Ratings */}
              <div className="flex items-center gap-2 mb-4">
                {renderStars()}
                <span className="text-gray-600 dark:text-gray-300 text-sm">
                  {averageRating.toFixed(1)} ({reviewCount} reviews)
                </span>
              </div>

              {/* Price */}
              <p className="text-xl font-semibold text-amber-600">₹{food.price}</p>
            </div>

            <button
              onClick={() => handleAddToCart(food)}
              disabled={food.stock <= 0}
              className={`px-4 py-2 rounded-full mt-4 md:mt-0 transition-all ${
                food.stock <= 0
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-amber-400 hover:bg-amber-500"
              }`}
            >
              {food.stock <= 0 ? "Out of Stock" : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>

      {/* Suggested Foods */}
      {suggestedFoods.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">You may also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {suggestedFoods.map(f => (
              <FoodCard key={f._id} food={f} onAdd={handleAddToCart} />
            ))}
          </div>
        </div>
      )}

      {/* Reviews */}
      <FoodReviews
        foodId={food._id}
        onRatingChange={(avg, count) => {
          setAverageRating(avg);
          setReviewCount(count);
        }}
      />
    </div>
  );
}

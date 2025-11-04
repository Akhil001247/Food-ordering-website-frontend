import React, { useState, useEffect } from "react";
import api from "../api/api";
import { Star } from "lucide-react";

export default function FoodReviews({ foodId, onRatingChange }) {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch reviews for this food
  const fetchReviews = async () => {
    try {
      const { data } = await api.get("/reviews");
      const foodReviews = data.filter(
        (r) => r.food_id && r.food_id._id.toString() === foodId
      );
      setReviews(foodReviews);

      const avg =
        foodReviews.reduce((acc, r) => acc + r.rating, 0) /
        (foodReviews.length || 1);
      onRatingChange(avg, foodReviews.length);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (foodId) fetchReviews();
  }, [foodId]);

  // Submit new review
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating) {
      setError("Please select a rating");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const { data } = await api.post(
        "/reviews",
        { food_id: foodId, rating, comment },
        { headers: { "Content-Type": "application/json" } }
      );

      setReviews((prev) => [data, ...prev]);
      setRating(0);
      setComment("");

      const avg =
        (reviews.reduce((acc, r) => acc + r.rating, 0) + data.rating) /
        (reviews.length + 1);
      onRatingChange(avg, reviews.length + 1);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to submit review");
    } finally {
      setLoading(false);
    }
  };

  // Render stars
  const renderStars = (value, onClick) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={20}
        className={`cursor-pointer ${
          i < value ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
        }`}
        onClick={onClick ? () => onClick(i + 1) : null}
      />
    ));
  };

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4">Reviews</h2>

      {/* Submit new review */}
      <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
        <div className="flex items-center mb-2">
          <span className="mr-2 font-semibold">Your Rating:</span>
          {renderStars(rating, setRating)}
        </div>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Write your review..."
          className="w-full p-2 rounded-lg border mb-2 dark:bg-gray-800 dark:border-gray-600"
        />
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg"
        >
          {loading ? "Submitting..." : "Submit Review"}
        </button>
      </form>

      {/* Display reviews */}
      {reviews.length === 0 ? (
        <p className="text-gray-500">No reviews yet.</p>
      ) : (
        <div className="space-y-4">
          {reviews.map((r) => (
            <div
              key={r._id}
              className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold">{r.user_id?.name || "User"}</span>
                <div>{renderStars(r.rating)}</div>
              </div>
              <p className="text-gray-700 dark:text-gray-300">{r.comment}</p>
              <p className="text-gray-400 text-xs mt-1">
                {new Date(r.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

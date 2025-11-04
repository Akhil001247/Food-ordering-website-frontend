import React, { useState } from "react";
import api from "../api/api";
import { Star } from "lucide-react";

export default function ReviewForm({ foodId, onReviewAdded }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!foodId) {
      setError("Invalid food. Cannot submit review.");
      return;
    }
    if (!rating || rating < 1 || rating > 5) {
      setError("Please select a rating between 1 and 5 stars.");
      return;
    }

    try {
      setLoading(true);
      console.log("Sending review:", { foodId, rating, comment });

      const { data } = await api.post("/reviews", {
        foodId: foodId,
        rating: Number(rating),
        comment: comment.trim(),
      });

      if (onReviewAdded) onReviewAdded(data);

      setRating(0);
      setHoverRating(0);
      setComment("");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to submit review.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 p-4 bg-white dark:bg-gray-800 rounded-2xl shadow"
    >
      {error && <p className="text-red-500">{error}</p>}

      {/* Star Rating */}
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }, (_, i) => i + 1).map((star) => (
          <Star
            key={star}
            size={24}
            className={`cursor-pointer transition ${
              star <= (hoverRating || rating)
                ? "text-yellow-400 fill-yellow-400"
                : "text-gray-300"
            }`}
            onClick={() => setRating(star)}
            onMouseEnter={() => setHoverRating(star)}
            onMouseLeave={() => setHoverRating(0)}
          />
        ))}
        <span className="ml-2 text-sm text-gray-600 dark:text-gray-300">
          {rating} / 5
        </span>
      </div>

      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        rows="3"
        placeholder="Write your review..."
        className="p-2 border rounded focus:ring-amber-400 focus:border-amber-400"
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-full font-semibold transition"
      >
        {loading ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
}

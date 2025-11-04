import React from "react";
import { Star } from "lucide-react";

export default function ReviewCard({ review }) {
  const { user, rating, comment, createdAt } = review;

  const stars = Array.from({ length: 5 }, (_, i) => (
    <Star
      key={i}
      size={16}
      className={i < rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"}
    />
  ));

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow">
      <div className="flex items-center justify-between mb-2">
        <div className="font-semibold">{user?.name || "Anonymous"}</div>
        <div className="flex">{stars}</div>
      </div>
      <p className="text-gray-600 dark:text-gray-300">{comment}</p>
      <div className="text-xs text-gray-400 mt-2">
        {new Date(createdAt).toLocaleDateString()}
      </div>
    </div>
  );
}

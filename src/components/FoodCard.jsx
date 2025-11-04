import React from "react";
import { useNavigate } from "react-router-dom";
import { Star } from "lucide-react";
import { calcDiscount } from "../utils/calcDiscount";

export default function FoodCard({ food, onAdd }) {
  const navigate = useNavigate();

  const imageUrl = food.image?.startsWith("/uploads")
    ? `${import.meta.env.VITE_API_URL}${food.image}`
    : food.image;

  const finalPrice = calcDiscount(food.price, food.discount);

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating - fullStars >= 0.5;
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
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
    <div
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition cursor-pointer flex flex-col overflow-hidden"
      onClick={(e) => {
        if (e.target.tagName !== "BUTTON") navigate(`/foods/${food._id}`);
      }}
    >
      {/* Food Image */}
      <div className="relative h-48 w-full overflow-hidden bg-gray-100">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={food.name}
            className="object-cover w-full h-full transform hover:scale-105 transition duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}

        
      </div>

      {/* Food Info */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-semibold mb-1 text-gray-900 dark:text-gray-200">
          {food.name}
        </h3>

        {/* ✅ Hotel Name */}
        {food.hotel?.name && (
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1 font-bold">
            {food.hotel.name}
          </p>
        )}

        {/* ✅ Stock Info */}
        <p
          className={`text-sm mb-2 ${
            food.stock > 0 ? "text-green-600 font-bold" : "text-red-500"
          }`}
        >
          {food.stock > 0
            ? `In Stock: ${food.stock}`
            : "Out of Stock"}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          {renderStars(food.rating || 0)}
        </div>

        {/* Price & Add Button */}
        <div className="mt-auto flex items-center justify-between pt-2">
          <div>
            <div className="text-lg font-bold text-amber-600">₹{finalPrice}</div>
            {food.discount > 0 && (
              <p className="text-sm text-gray-500 dark:text-gray-400">
                <span className="line-through mr-1">₹{food.price}</span>
                <span className="text-green-600 font-semibold">
                  -{food.discount}%
                </span>
              </p>
            )}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onAdd(food);
            }}
            className="bg-amber-400 hover:bg-amber-500 text-white px-4 py-2 rounded-full font-semibold transition"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

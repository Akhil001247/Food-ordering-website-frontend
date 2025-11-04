import React from "react";
import { Link } from "react-router-dom";
import { Star, MapPin } from "lucide-react";

export default function HotelCard({ hotel }) {
  console.log("HotelCard hotel:", hotel);
  const imageUrl = hotel.image
    ? hotel.image.startsWith("/uploads")
      ? `${import.meta.env.VITE_API_URL}${hotel.image}`
      : hotel.image
    : "/placeholder.png";

  // Convert rating safely
  const ratingValue = parseFloat(hotel.rating) || 0;

  // Function to render star rating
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
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl transition p-4 flex flex-col">
      {/* Hotel Image */}
      <Link to={`/hotels/${hotel._id || hotel.name}`} className="block">
        <div className="h-48 w-full rounded-xl overflow-hidden mb-4 bg-gray-100 dark:bg-gray-700">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={hotel.name}
              className="object-cover w-full h-full transform hover:scale-105 transition duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No image
            </div>
          )}
        </div>

        {/* Hotel Info */}
        <h3 className="text-xl font-semibold text-gray-800 dark:text-amber-300 mb-1">
          {hotel.name}
        </h3>

        {/* Location */}
        <p className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-2">
          <MapPin className="w-4 h-4 mr-1 text-amber-500" />
          {hotel.city ? `${hotel.city}, ${hotel.state}` : hotel.state || "—"}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {renderStars(ratingValue)}
          <span className="text-sm text-gray-600 dark:text-gray-300 ml-1">
            {ratingValue.toFixed(1)}
          </span>
        </div>
      </Link>

      {/* Footer: Avg Price + Button */}
      <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
        {hotel.avgPrice && (
          <div className="text-lg font-semibold text-amber-500">
            Avg. ₹{hotel.avgPrice}
          </div>
        )}
        <Link
          to={`/hotels/${hotel._id || hotel.name}`}
          className="bg-amber-400 text-black px-4 py-1.5 rounded-full font-semibold hover:bg-amber-500 transition"
        >
          View
        </Link>
      </div>
    </div>
  );
}

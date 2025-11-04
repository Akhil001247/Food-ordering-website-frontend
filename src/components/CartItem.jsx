import React from "react";
import { useCart } from "../context/CartContext";

export default function CartItem({ item }) {
  const { updateQty, removeFromCart } = useCart();

  const imageUrl = item.image?.startsWith("/uploads")
    ? `${import.meta.env.VITE_API_URL}${item.image}`
    : item.image;

  return (
    <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
      {/* Left - Image + Info */}
      <div className="flex items-center gap-3">
        <div className="w-16 h-16 rounded-lg overflow-hidden bg-gray-200">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={item.name}
              className="object-cover w-full h-full"
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              No image
            </div>
          )}
        </div>
        <div>
          <div className="font-semibold">{item.name}</div>
          <div className="text-sm text-gray-500">₹{item.price.toFixed(2)}</div>
        </div>
      </div>

      {/* Right - Quantity + Actions */}
      <div className="flex items-center gap-2">
        <input
          type="number"
          min="1"
          value={item.qty}
          onChange={(e) =>
            updateQty(item._id, Math.max(1, Number(e.target.value)))
          }
          className="w-16 p-1 border rounded text-center"
        />
        <button
          onClick={() => removeFromCart(item._id)}
          className="px-3 py-1 border rounded text-red-500 hover:bg-red-50"
        >
          Remove
        </button>
      </div>
    </div>
  );
}

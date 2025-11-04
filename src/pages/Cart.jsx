import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import CartItem from "../components/CartItem";
import FoodCard from "../components/FoodCard";
import api from "../api/api";

export default function Cart() {
  const { items, totalPrice, addToCart } = useCart();
  const navigate = useNavigate();

  const [suggestedFoods, setSuggestedFoods] = useState([]);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (items.length === 0) return;

      try {
        // Pick the first food’s hotel ID
        const hotelId =
          items[0].hotel?._id || items[0].hotel || items[0].hotelId;
        if (!hotelId) return;

        // Fetch other foods from the same hotel
        const res = await api.get(`/foods?hotel=${hotelId}`);
        const allFoods = res.data.foods || [];

        // Filter out the ones already in the cart
        const cartIds = items.map((i) => i._id);
        const suggestions = allFoods.filter((f) => !cartIds.includes(f._id));

        // Show up to 4
        setSuggestedFoods(suggestions.slice(0, 4));
      } catch (err) {
        console.error("Failed to fetch food suggestions:", err);
      }
    };

    fetchSuggestions();
  }, [items]);

  if (items.length === 0) {
    return (
      <div className="text-center py-16 dark:bg-gray-700">
        <h2 className="text-xl">Your cart is empty</h2>
        <Link to="/foods" className="text-amber-500 hover:underline">
          Browse foods
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl p-6 shadow dark:bg-gray-800">
      <h2 className="text-2xl font-bold mb-4">Your cart</h2>

      <div className="space-y-4">
        {items.map((item) => (
          <CartItem key={item._id} item={item} />
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between">
        <div className="text-amber-400 text-lg font-bold">
          Total: ₹{totalPrice.toFixed(2)}
        </div>
        <button
          onClick={() => navigate("/checkout")}
          className="bg-amber-400 px-4 py-2 rounded-full hover:bg-amber-500 transition"
        >
          Checkout
        </button>
      </div>

      {/* Suggested Foods */}
      {suggestedFoods.length > 0 && (
        <div className="mt-10">
          <h3 className="text-xl font-semibold mb-4 text-gray-800">
            You may also like
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {suggestedFoods.map((food) => (
              <FoodCard
                key={food._id}
                food={food}
                onAdd={() => addToCart(food)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

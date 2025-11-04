import React, { useEffect, useState } from "react";
import api from "../api/api";
import FoodCard from "../components/FoodCard";
import { useCart } from "../context/CartContext";
import HomeCarousel from "../components/HomeCarousel";

export default function Home() {
  const [foods, setFoods] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get("/foods");
        setFoods(data.foods || []);
      } catch (err) {
        console.error("Error fetching foods:", err);
      }
    })();
  }, []);

  const getImageUrl = (path) => {
    if (!path) return "/placeholder.png";
    if (path.startsWith("/uploads")) {
      return `${import.meta.env.VITE_API_URL}${path}`;
    }
    return path;
  };

  // ✅ Include coupon image first
  const carouselSlides = [
    {
      image: `${window.location.origin}/carousel/coupon1.jpg`, // <-- FIXED PATH
      title: "🎟️ Use Code WELCOME10 — Get 20% OFF (Min 5 Orders)",
    },
    {
      image: `${window.location.origin}/carousel/coupon2.jpg`, // <-- FIXED PATH
      title: "🎟️ Use Code HELLOWORLD10 — Get 10% OFF (Min 2 Orders)",
    },
    {
      image: `${window.location.origin}/carousel/Available1.jpg`, // <-- FIXED PATH
      title: "🎟️ FOOD AVAILABLE ON — SPICY TREATS",
    },
    {
      image: `${window.location.origin}/carousel/Available2.jpg`, // <-- FIXED PATH
      title: "🎟️ FOOD AVAILABLE ON — PUNJAB RASOI",
    },
    {
      image: `${window.location.origin}/carousel/Available3.jpg`, // <-- FIXED PATH
      title: "🎟️ FOOD AVAILABLE ON — SPICY TREATS)",
    },
    ...foods.slice(0, 0).map((f) => ({
      image: getImageUrl(f.image),
      title: f.name,
    })),
  ];

  return (
    <div className="p-4 max-w-6xl mx-auto">
      {/* ✅ Carousel Section */}
      {carouselSlides.length > 0 && <HomeCarousel slides={carouselSlides} />}

      {/* ✅ Trending Dishes Section */}
      <h1 className="text-3xl font-semibold mt-8 mb-4">Trending Dishes</h1>
      {foods.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {foods.slice(0, 8).map((f) => (
            <FoodCard key={f._id} food={f} onAdd={addToCart} />
          ))}
        </div>
      ) : (
        <p className="text-gray-500 dark:text-gray-300 text-center py-10">
          No foods available.
        </p>
      )}
    </div>
  );
}

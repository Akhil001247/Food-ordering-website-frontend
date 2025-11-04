import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, BadgePercent } from "lucide-react";

export default function HomeCarousel({ slides = [] }) {
  const [index, setIndex] = useState(0);

  const nextSlide = () => setIndex((i) => (i + 1) % slides.length);
  const prevSlide = () => setIndex((i) => (i - 1 + slides.length) % slides.length);

  if (!slides.length) return null;

  const currentSlide = slides[index];
  const isCoupon =
    currentSlide?.title?.toLowerCase().includes("code") ||
    currentSlide?.title?.toLowerCase().includes("off");

  // ⏱️ Auto-slide timing logic
  useEffect(() => {
    const delay = isCoupon ? 5000 : 2500; // Coupon stays longer
    const timer = setTimeout(nextSlide, delay);
    return () => clearTimeout(timer);
  }, [index, isCoupon, slides.length]);

  return (
    <div className="relative w-full h-[280px] sm:h-[360px] rounded-2xl overflow-hidden shadow-2xl">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentSlide.image}
          src={currentSlide.image}
          alt={currentSlide.title}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      {/* Title + badge */}
      <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col gap-2">
        {isCoupon && (
          <div className="flex items-center gap-2 bg-yellow-500/90 text-black px-3 py-1 rounded-full w-fit font-semibold shadow-md animate-pulse">
            <BadgePercent className="w-4 h-4" />
            Special Offer
          </div>
        )}
        <motion.div
          key={currentSlide.title}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className={`backdrop-blur-md px-4 py-2 rounded-xl inline-block border ${
            isCoupon
              ? "bg-yellow-500/20 border-yellow-400/40"
              : "bg-black/60 border-gray-700/60"
          }`}
        >
          <h2
            className={`text-lg sm:text-xl font-semibold ${
              isCoupon ? "text-yellow-400" : "text-white"
            }`}
          >
            {currentSlide.title}
          </h2>
        </motion.div>
      </div>

      {/* Navigation buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full transition"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full transition"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Bottom shimmer bar */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-yellow-500 via-white to-yellow-500 animate-pulse" />
    </div>
  );
}

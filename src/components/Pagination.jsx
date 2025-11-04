// src/components/Pagination.jsx
import React from "react";

const Pagination = ({ page, pages, onPageChange }) => {
  if (pages <= 1) return null;

  return (
    <div className="flex justify-center mt-4 space-x-2">
      {[...Array(pages).keys()].map((x) => (
        <button
          key={x + 1}
          onClick={() => onPageChange(x + 1)}
          className={`px-3 py-1 rounded transition ${
            page === x + 1
              ? "bg-orange-500 text-white shadow"
              : "bg-gray-200 hover:bg-gray-300"
          }`}
        >
          {x + 1}
        </button>
      ))}
    </div>
  );
};

export default Pagination;

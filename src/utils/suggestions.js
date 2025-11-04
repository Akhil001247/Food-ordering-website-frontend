// src/utils/suggestions.js

/**
 * Suggest related foods by category.
 * @param {Array} foods - All foods list
 * @param {string} category - Current food category
 * @param {string} excludeId - Current food id (to avoid suggesting itself)
 * @param {number} limit - Max suggestions
 * @returns {Array} Suggested foods
 */
export const suggestFoodsByCategory = (foods, category, excludeId, limit = 4) => {
  if (!foods?.length) return [];
  return foods
    .filter(f => f.category === category && f._id !== excludeId)
    .slice(0, limit);
};

/**
 * Suggest trending foods (by rating or orders).
 * @param {Array} foods - All foods list
 * @param {number} limit - Max suggestions
 * @returns {Array} Trending foods
 */
export const suggestTrendingFoods = (foods, limit = 4) => {
  if (!foods?.length) return [];
  return [...foods]
    .sort((a, b) => (b.rating || 0) - (a.rating || 0)) // highest rated first
    .slice(0, limit);
};

/**
 * Suggest hotels by location (nearby).
 * @param {Array} hotels - All hotels list
 * @param {string} location - User's location
 * @param {number} limit - Max suggestions
 * @returns {Array} Suggested hotels
 */
export const suggestHotelsByLocation = (hotels, location, limit = 4) => {
  if (!hotels?.length) return [];
  return hotels
    .filter(h => h.location?.toLowerCase().includes(location?.toLowerCase()))
    .slice(0, limit);
};

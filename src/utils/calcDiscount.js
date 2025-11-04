// src/utils/calcDiscount.js

/**
 * Calculate final price after applying discount.
 * @param {number} price - Original price
 * @param {number} discount - Discount percentage (0-100)
 * @returns {number} Final price after discount (rounded to 2 decimals)
 */
export const calcDiscount = (price, discount = 0) => {
  if (!price || discount <= 0) return price;
  const final = price - (price * discount) / 100;
  return Math.max(0, Number(final.toFixed(2)));
};

/**
 * Get discount amount only.
 * @param {number} price - Original price
 * @param {number} discount - Discount percentage (0-100)
 * @returns {number} Discount amount
 */
export const getDiscountAmount = (price, discount = 0) => {
  if (!price || discount <= 0) return 0;
  return Number(((price * discount) / 100).toFixed(2));
};

// ============================
// CAR LISTINGS UTILS
// ============================

// Helper: format price in PHP
export const formatPrice = (price) => {
  if (price === null || price === undefined) return '';
  // Ensure it's a number
  const numPrice = Number(price);
  if (isNaN(numPrice)) return price;
  return '₱' + numPrice.toLocaleString();
};

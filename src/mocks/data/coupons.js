export const MOCK_COUPONS = [
  { code: 'SAVE10', discount: 10, type: 'percent', minOrder: 0 },
  { code: 'SAVE20', discount: 20, type: 'percent', minOrder: 100 },
  { code: 'FLAT15', discount: 15, type: 'fixed', minOrder: 50 },
];

export function validateCoupon(code, subtotal) {
  const coupon = MOCK_COUPONS.find((c) => c.code.toUpperCase() === code.toUpperCase());
  if (!coupon) return { valid: false, message: 'Invalid coupon code' };
  if (subtotal < coupon.minOrder) {
    return { valid: false, message: `Minimum order of $${coupon.minOrder} required` };
  }
  const discount =
    coupon.type === 'percent' ? (subtotal * coupon.discount) / 100 : coupon.discount;
  return { valid: true, coupon, discount: Math.min(discount, subtotal) };
}

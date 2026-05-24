import { validateCoupon } from '@/mocks/data/coupons';
import { sleep } from '@/shared/lib/utils';

export const checkoutService = {
  async submitOrder(order) {
    await sleep(200);
    if (!order.items?.length) {
      throw new Error('Cart is empty');
    }
    return {
      id: `ORD-${Date.now()}`,
      status: 'confirmed',
      ...order,
      createdAt: new Date().toISOString(),
    };
  },

  async validateCoupon(code, subtotal) {
    await sleep(50);
    return validateCoupon(code, subtotal);
  },
};

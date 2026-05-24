'use client';

import { useMutation } from '@tanstack/react-query';
import { checkoutService } from '@/modules/data-platform/services/checkout-service';

export function useCheckout() {
  return useMutation({
    mutationFn: checkoutService.submitOrder,
    retry: 1,
  });
}

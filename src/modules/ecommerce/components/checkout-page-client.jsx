'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Label } from '@/shared/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { formatCurrency } from '@/shared/lib/utils';
import { useCartStore } from '@/store/cart-store';
import { useCheckout } from '@/modules/data-platform/hooks/use-checkout';
import { checkoutService } from '@/modules/data-platform/services/checkout-service';
import { EmptyState } from '@/shared/components/empty-state';
import { useRouter } from 'next/navigation';
import { ROUTES } from '@/shared/constants/routes';

const checkoutSchema = z.object({
  email: z.string().email(),
  name: z.string().min(2),
  address: z.string().min(5),
  city: z.string().min(2),
  zip: z.string().min(3),
});

export function CheckoutPageClient() {
  const router = useRouter();
  const { items, getSubtotal, clearCart, coupon, setCoupon } = useCartStore();
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');
  const checkout = useCheckout();

  const subtotal = getSubtotal();
  const total = Math.max(0, subtotal - discount);

  const form = useForm({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { email: '', name: '', address: '', city: '', zip: '' },
  });

  const applyCoupon = async () => {
    try {
      const result = await checkoutService.validateCoupon(couponCode, subtotal);
      if (result.valid) {
        setDiscount(result.discount);
        setCoupon(result.coupon);
        setCouponError('');
      } else {
        setCouponError(result.message);
      }
    } catch {
      setCouponError('Failed to validate coupon');
    }
  };

  const onSubmit = async (data) => {
    const order = await checkout.mutateAsync({
      ...data,
      items,
      subtotal,
      discount,
      total,
      coupon: coupon?.code,
    });
    clearCart();
    router.push(`${ROUTES.products}?order=${order.id}`);
  };

  if (!items.length) {
    return <EmptyState title="Nothing to checkout" description="Your cart is empty." />;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">Checkout</h1>
      <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Shipping details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {['email', 'name', 'address', 'city', 'zip'].map((field) => (
              <div key={field}>
                <Label htmlFor={field}>{field.charAt(0).toUpperCase() + field.slice(1)}</Label>
                <Input id={field} {...form.register(field)} className="mt-1" />
                {form.formState.errors[field] && (
                  <p className="mt-1 text-sm text-red-600">{form.formState.errors[field].message}</p>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Order summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount</span>
                <span>-{formatCurrency(discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-bold">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Coupon code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />
              <Button type="button" variant="outline" onClick={applyCoupon}>
                Apply
              </Button>
            </div>
            {couponError && <p className="text-sm text-red-600">{couponError}</p>}
            <Button type="submit" className="w-full" disabled={checkout.isPending}>
              {checkout.isPending ? 'Processing...' : 'Place order'}
            </Button>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}

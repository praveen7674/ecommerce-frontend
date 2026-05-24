'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { Card, CardContent } from '@/shared/components/ui/card';
import { formatCurrency } from '@/shared/lib/utils';
import { ROUTES } from '@/shared/constants/routes';
import { useCartStore } from '@/store/cart-store';
import { EmptyState } from '@/shared/components/empty-state';
import { ShoppingCart } from 'lucide-react';

export function CartPageClient() {
  const { items, updateQuantity, removeItem, getSubtotal } = useCartStore();
  const subtotal = getSubtotal();

  if (!items.length) {
    return (
      <EmptyState
        icon={ShoppingCart}
        title="Your cart is empty"
        description="Add products to get started."
        actionLabel="Browse products"
        onAction={() => (window.location.href = ROUTES.products)}
      />
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">Shopping Cart</h1>
      <div className="space-y-4">
        {items.map((item) => (
          <Card key={item.productId}>
            <CardContent className="flex items-center gap-4 p-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex-1">
                <Link href={ROUTES.product(item.slug)} className="font-medium hover:underline">
                  {item.name}
                </Link>
                <p className="text-sm text-zinc-500">{formatCurrency(item.price)} each</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="icon" onClick={() => updateQuantity(item.productId, item.quantity - 1)}>
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-8 text-center">{item.quantity}</span>
                <Button variant="outline" size="icon" onClick={() => updateQuantity(item.productId, item.quantity + 1)}>
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <p className="w-24 text-right font-semibold">
                {formatCurrency(item.price * item.quantity)}
              </p>
              <Button variant="ghost" size="icon" onClick={() => removeItem(item.productId)}>
                <Trash2 className="h-4 w-4 text-red-500" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-8 flex items-center justify-between border-t pt-6">
        <p className="text-xl font-bold">Subtotal: {formatCurrency(subtotal)}</p>
        <Button asChild size="lg">
          <Link href={ROUTES.checkout}>Proceed to checkout</Link>
        </Button>
      </div>
    </div>
  );
}

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { Card, CardContent } from '@/shared/components/ui/card';
import { formatCurrency } from '@/shared/lib/utils';
import { ROUTES } from '@/shared/constants/routes';
import { useWishlistStore } from '@/store/wishlist-store';
import { useCartStore } from '@/store/cart-store';
import { EmptyState } from '@/shared/components/empty-state';

export function WishlistPageClient() {
  const { items, removeItem } = useWishlistStore();
  const addToCart = useCartStore((s) => s.addItem);

  if (!items.length) {
    return (
      <EmptyState
        icon={Heart}
        title="Your wishlist is empty"
        description="Save products you love for later."
        actionLabel="Browse products"
        onAction={() => (window.location.href = ROUTES.products)}
      />
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-8 text-3xl font-bold">Wishlist</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <Card key={item.id}>
            <CardContent className="flex gap-4 p-4">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg">
                <Image src={item.image} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <Link href={ROUTES.product(item.slug)} className="font-medium hover:underline">
                    {item.name}
                  </Link>
                  <p className="font-semibold">{formatCurrency(item.price)}</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => addToCart(item)}>
                    <ShoppingCart className="h-4 w-4" />
                    Add to cart
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => removeItem(item.id)}>
                    Remove
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

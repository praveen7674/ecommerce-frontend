'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/shared/components/ui/button';
import { Badge } from '@/shared/components/ui/badge';
import { formatCurrency } from '@/shared/lib/utils';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';
import { useUiStore } from '@/store/ui-store';
import { PermissionGuard } from '@/modules/rbac/components/permission-guard';
import { ProductCard } from '@/modules/ecommerce/components/product-card';
import { useQuery } from '@tanstack/react-query';
import { productService } from '@/modules/data-platform/services/product-service';
import { QUERY_KEYS } from '@/config/query-config';
import { ProductCardSkeleton } from '@/modules/ecommerce/components/product-skeleton';

export function ProductDetailClient({ product }) {
  const addToCart = useCartStore((s) => s.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const addRecentlyViewed = useUiStore((s) => s.addRecentlyViewed);

  const { data: related } = useQuery({
    queryKey: QUERY_KEYS.relatedProducts(product.id),
    queryFn: ({ signal }) => productService.getRelatedProducts(product.id, signal),
  });

  useEffect(() => {
    addRecentlyViewed(product);
  }, [product, addRecentlyViewed]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative aspect-square overflow-hidden rounded-xl"
        >
          <Image src={product.image} alt={product.name} fill className="object-cover" priority />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <Badge variant="secondary">{product.category}</Badge>
          <h1 className="mt-2 text-3xl font-bold">{product.name}</h1>
          <p className="mt-1 text-zinc-500">{product.brand}</p>
          <div className="mt-2 flex items-center gap-1">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span className="font-medium">{product.rating}</span>
            <span className="text-sm text-zinc-500">({product.reviewCount} reviews)</span>
          </div>
          <p className="mt-4 text-3xl font-bold">{formatCurrency(product.price)}</p>
          <p className="mt-4 text-zinc-600 dark:text-zinc-400">{product.description}</p>
          <div className="mt-6 flex gap-3">
            <PermissionGuard permission="product.read">
              <Button size="lg" onClick={() => addToCart(product)}>
                <ShoppingCart className="h-5 w-5" />
                Add to cart
              </Button>
            </PermissionGuard>
            <PermissionGuard
              permission="product.delete"
            >
              <Button size="lg" variant="destructive">
                Delete
              </Button>
            </PermissionGuard>
            <Button size="lg" variant="outline" onClick={() => toggleItem(product)}>
              <Heart
                className={`h-5 w-5 ${isInWishlist(product.id) ? 'fill-red-500 text-red-500' : ''}`}
              />
            </Button>
          </div>
        </motion.div>
      </div>
      {related?.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold">Related products</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

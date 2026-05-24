'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { memo } from 'react';
import { Button } from '@/shared/components/ui/button';
import { Badge } from '@/shared/components/ui/badge';
import { Card, CardContent, CardFooter } from '@/shared/components/ui/card';
import { formatCurrency } from '@/shared/lib/utils';
import { ROUTES } from '@/shared/constants/routes';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';
import { PermissionGuard } from '@/modules/rbac/components/permission-guard';

function ProductCardComponent({ product }) {
  const addToCart = useCartStore((s) => s.addItem);
  const { toggleItem, isInWishlist } = useWishlistStore();
  const inWishlist = isInWishlist(product.id);

  return (
    <motion.div layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
      <Card className="group overflow-hidden">
        <Link href={ROUTES.product(product.slug)} className="relative block aspect-square overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform group-hover:scale-105"
          />
          {product.featured && (
            <Badge className="absolute left-2 top-2">Featured</Badge>
          )}
        </Link>
        <CardContent className="p-4">
          <Link href={ROUTES.product(product.slug)}>
            <h3 className="line-clamp-2 font-medium hover:underline">{product.name}</h3>
          </Link>
          <p className="mt-1 text-sm text-zinc-500">{product.brand}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-lg font-bold">{formatCurrency(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-sm text-zinc-400 line-through">
                {formatCurrency(product.compareAtPrice)}
              </span>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex gap-2 p-4 pt-0">
          <PermissionGuard permission="product.read">
            <Button className="flex-1" size="sm" onClick={() => addToCart(product)}>
              <ShoppingCart className="h-4 w-4" />
              Add
            </Button>
          </PermissionGuard>
          <Button
            variant="outline"
            size="icon"
            onClick={() => toggleItem(product)}
            aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart className={`h-4 w-4 ${inWishlist ? 'fill-red-500 text-red-500' : ''}`} />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

export const ProductCard = memo(ProductCardComponent);

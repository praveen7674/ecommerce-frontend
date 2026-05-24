'use client';

import { useRef, useCallback, useMemo } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { ProductCard } from '@/modules/ecommerce/components/product-card';
import { ProductCardSkeleton } from '@/modules/ecommerce/components/product-skeleton';
import { EmptyState } from '@/shared/components/empty-state';

export function ProductGrid({
  products,
  isLoading,
  hasMore,
  onLoadMore,
}) {
  const parentRef = useRef(null);

  const rowVirtualizer = useVirtualizer({
    count: Math.ceil(products.length / 4),
    getScrollElement: () => parentRef.current,
    estimateSize: () => 450,
    overscan: 5,
  });

  const loadMoreRef = useCallback(
    (node) => {
      if (!node || !hasMore || isLoading) return;

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            onLoadMore?.();
          }
        },
        { threshold: 0.1 }
      );

      observer.observe(node);

      return () => observer.disconnect();
    },
    [hasMore, isLoading, onLoadMore]
  );

  if (isLoading && !products.length) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (!products.length) {
    return (
      <EmptyState
        title="No products found"
        description="Try different search or filter criteria."
      />
    );
  }

  return (
    <div
      ref={parentRef}
      className="max-h-[calc(100vh-12rem)] overflow-auto"
    >
      <div
        className="relative w-full"
        style={{
          height: `${rowVirtualizer.getTotalSize()}px`,
        }}
      >
        {rowVirtualizer.getVirtualItems().map((virtualRow) => {
          const start = virtualRow.index * 4;
          const rowProducts = products.slice(
            start,
            start + 4
          );

          return (
            <div
              key={virtualRow.key}
              ref={rowVirtualizer.measureElement}
              className="absolute left-0 grid w-full grid-cols-1 gap-4 pb-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              style={{
                transform: `translateY(${virtualRow.start}px)`,
              }}
            >
              {rowProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>
          );
        })}
      </div>

      {hasMore && <div ref={loadMoreRef} className="h-10" />}

      {isLoading && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      )}
    </div>
  );
}
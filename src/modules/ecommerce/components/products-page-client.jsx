'use client';

import { useMemo, useState } from 'react';
import { useInfiniteProducts } from '@/modules/data-platform/hooks/use-products';
import { useDebounce } from '@/shared/hooks/use-debounce';
import { ProductFilters } from '@/modules/ecommerce/components/product-filters';
import { ProductGrid } from '@/modules/ecommerce/components/product-grid';
import { useUiStore } from '@/store/ui-store';

const defaultFilters = {
  search: '',
  category: 'all',
  sort: 'popular',
  minPrice: '',
  maxPrice: '',
};

export function ProductsPageClient() {
  const [filters, setFilters] = useState(defaultFilters);
  const debouncedSearch = useDebounce(filters.search, 400);
  const toggleFilters = useUiStore((s) => s.toggleFilters);
  const filtersOpen = useUiStore((s) => s.filtersOpen);

  const queryParams = useMemo(
    () => ({
      search: debouncedSearch,
      category: filters.category,
      sort: filters.sort,
      minPrice: filters.minPrice || undefined,
      maxPrice: filters.maxPrice || undefined,
      limit: 12,
    }),
    [debouncedSearch, filters]
  );

  const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useInfiniteProducts(queryParams);

  const products = useMemo(
    () => data?.pages.flatMap((page) => page.data) ?? [],
    [data]
  );

  const handleChange = (patch) => setFilters((prev) => ({ ...prev, ...patch }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Products</h1>
        <p className="mt-1 text-zinc-500">Browse the catalog</p>
      </div>
      <div className="flex flex-col gap-8 lg:flex-row">
        {
          filtersOpen && (
            <div className="w-full shrink-0 lg:w-64">
              <ProductFilters
                filters={filters}
                onChange={handleChange}
                onReset={() => setFilters(defaultFilters)}
              />
            </div>

          )
        }
        <div className="flex-1">
          <button
            type="button"
            className="mb-4 text-sm underline lg:hidden"
            onClick={toggleFilters}
          >
            Show filters
          </button>
          <ProductGrid
            products={products}
            isLoading={isLoading || isFetchingNextPage}
            hasMore={hasNextPage}
            onLoadMore={() => fetchNextPage()}
          />
        </div>
      </div>
    </div>
  );
}

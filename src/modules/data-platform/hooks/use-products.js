'use client';

import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/config/query-config';
import { productService } from '@/modules/data-platform/services/product-service';

export function useProducts(params = {}, options = {}) {
  return useQuery({
    queryKey: [...QUERY_KEYS.products, params],
    queryFn: ({ signal }) => productService.getProducts(params, signal),
    ...options,
  });
}

export function useInfiniteProducts(params = {}) {
  return useInfiniteQuery({
    queryKey: [...QUERY_KEYS.products, 'infinite', params],
    queryFn: ({ pageParam = 1, signal }) =>
      productService.getProducts({ ...params, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.pagination.hasMore ? lastPage.pagination.page + 1 : undefined,
  });
}

export function useProduct(slug, options = {}) {
  return useQuery({
    queryKey: QUERY_KEYS.product(slug),
    queryFn: ({ signal }) => productService.getProduct(slug, signal),
    enabled: Boolean(slug),
    ...options,
  });
}

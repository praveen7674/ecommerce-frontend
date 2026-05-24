export const QUERY_KEYS = {
  auth: ['auth'],
  permissions: ['permissions'],
  products: ['products'],
  product: (slug) => ['product', slug],
  cart: ['cart'],
  checkout: ['checkout'],
  recommendations: ['recommendations'],
  relatedProducts: (id) => ['related-products', id],
  recentlyViewed: ['recently-viewed'],
  dashboard: (id) => ['dashboard', id],
  dashboards: ['dashboards'],
};

export const DEFAULT_STALE_TIME = 60 * 1000;
export const DEFAULT_GC_TIME = 5 * 60 * 1000;
export const DEFAULT_RETRY = 2;

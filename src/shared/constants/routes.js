export const ROUTES = {
  home: '/',
  login: '/login',
  products: '/products',
  product: (slug) => `/products/${slug}`,
  cart: '/cart',
  wishlist: '/wishlist',
  checkout: '/checkout',
  dashboard: '/dashboard',
  dashboardShare: (id) => `/dashboard/share/${id}`,
  admin: '/admin',
  adminUsers: '/admin/users',
};

export const PROTECTED_ROUTES = [
  { path: '/admin', permissions: ['user.read'] },
  { path: '/dashboard', permissions: ['dashboard.view'] },
  { path: '/checkout', permissions: ['product.read'] },
];

export const PUBLIC_ROUTES = ['/login', '/products', '/'];

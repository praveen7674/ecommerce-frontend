'use client';

import Link from 'next/link';
import { ShoppingCart, Heart, LayoutDashboard, Shield, LogOut } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { Badge } from '@/shared/components/ui/badge';
import { ROUTES } from '@/shared/constants/routes';
import { useAuth } from '@/modules/auth/hooks/use-auth';
import { useCartStore } from '@/store/cart-store';
import { useWishlistStore } from '@/store/wishlist-store';
import { PermissionGuard } from '@/modules/rbac/components/permission-guard';

export function AppHeader() {
  const { user, logout } = useAuth();
  const cartCount = useCartStore((s) => s.items.reduce((acc, i) => acc + i.quantity, 0));
  const wishlistCount = useWishlistStore((s) => s.items.length);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href={ROUTES.home} className="text-xl font-bold tracking-tight">
          {'Ecommerce'}
        </Link>
        <nav className="flex items-center gap-1 sm:gap-2">
          <Button variant="ghost" asChild>
            <Link href={ROUTES.products}>Products</Link>
          </Button>
          <PermissionGuard permission="dashboard.view">
            <Button variant="ghost" asChild>
              <Link href={ROUTES.dashboard}>
                <LayoutDashboard className="h-4 w-4" />
                <span className="hidden sm:inline">Dashboard</span>
              </Link>
            </Button>
          </PermissionGuard>
          <PermissionGuard permission="user.read">
            <Button variant="ghost" asChild>
              <Link href={ROUTES.admin}>
                <Shield className="h-4 w-4" />
                <span className="hidden sm:inline">Admin</span>
              </Link>
            </Button>
          </PermissionGuard>
          <Button variant="ghost" asChild className="relative">
            <Link href={ROUTES.wishlist}>
              <Heart className="h-4 w-4" />
              {wishlistCount > 0 && (
                <Badge className="absolute -right-1 -top-1 h-5 min-w-5 px-1">{wishlistCount}</Badge>
              )}
            </Link>
          </Button>
          <Button variant="ghost" asChild className="relative">
            <Link href={ROUTES.cart}>
              <ShoppingCart className="h-4 w-4" />
              {cartCount > 0 && (
                <Badge className="absolute -right-1 -top-1 h-5 min-w-5 px-1">{cartCount}</Badge>
              )}
            </Link>
          </Button>
          {user ? (
            <Button variant="outline" size="sm" onClick={logout}>
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">{user.name}</span>
            </Button>
          ) : (
            <Button asChild size="sm">
              <Link href={ROUTES.login}>Sign in</Link>
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}

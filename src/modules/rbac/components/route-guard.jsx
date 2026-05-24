'use client';

import { useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { usePermissionContext } from '@/modules/rbac/providers/permission-provider';
import { getRequiredPermissionsForPath } from '@/modules/rbac/utils/route-permissions';
import { ROUTES } from '@/shared/constants/routes';
import { Skeleton } from '@/shared/components/ui/skeleton';

export function RouteGuard({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const { canAny, isLoading } = usePermissionContext();

  const required = getRequiredPermissionsForPath(pathname);
  const allowed = required.length === 0 || canAny(required);

  useEffect(() => {
    if (!isLoading && !allowed) {
      router.replace(`${ROUTES.login}?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [isLoading, allowed, router, pathname]);

  if (isLoading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Skeleton className="h-12 w-48" />
      </div>
    );
  }

  if (!allowed) return null;
  return children;
}

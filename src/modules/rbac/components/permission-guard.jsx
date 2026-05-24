'use client';

import { usePermission } from '@/modules/rbac/hooks/use-permission';
import { usePermissions } from '@/modules/rbac/hooks/use-permissions';
import { Skeleton } from '@/shared/components/ui/skeleton';

export function PermissionGuard({
  permission,
  permissions,
  mode = 'any',
  fallback = null,
  loadingFallback,
  children,
}) {
  const single = usePermission(permission);
  const batch = usePermissions(permissions ?? [], mode);

  const isLoading = permission ? single.isLoading : batch.isLoading;
  const allowed = permission ? single.allowed : batch.allowed;

  if (isLoading) {
    return loadingFallback ?? <Skeleton className="h-8 w-24" />;
  }

  if (!allowed) return fallback;
  return children;
}

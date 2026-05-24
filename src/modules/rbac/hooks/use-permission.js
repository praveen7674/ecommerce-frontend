'use client';

import { usePermissionContext } from '@/modules/rbac/providers/permission-provider';

/**
 * Check a single permission with memoized O(1) lookup.
 */
export function usePermission(permission) {
  const { can, isLoading, permissionMap } = usePermissionContext();
  const allowed = can(permission);
  return { allowed, isLoading, permissionMap };
}

'use client';

import { useMemo } from 'react';
import { usePermissionContext } from '@/modules/rbac/providers/permission-provider';

/**
 * Batch permission checks — avoids multiple hook calls in list UIs.
 */
export function usePermissions(permissions = [], mode = 'any') {
  const { canAny, canAll, isLoading, permissions: allPermissions } = usePermissionContext();

  const allowed = useMemo(
    () => (mode === 'all' ? canAll(permissions) : canAny(permissions)),
    [canAny, canAll, permissions, mode]
  );

  const checks = useMemo(() => {
    const result = {};
    for (const p of permissions) {
      result[p] = canAny([p]);
    }
    return result;
  }, [permissions, canAny]);

  return { allowed, checks, isLoading, allPermissions };
}

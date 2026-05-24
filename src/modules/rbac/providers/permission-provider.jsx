'use client';

import { createContext, useCallback, useContext, useMemo } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { QUERY_KEYS } from '@/config/query-config';
import { useAuth } from '@/modules/auth/hooks/use-auth';
import { getPermissionsForRole } from '@/modules/auth/services/auth-service';
import {
  buildPermissionMap,
  checkPermission,
  checkAnyPermission,
  checkAllPermissions,
} from '@/modules/rbac/utils/permission-engine';

const PermissionContext = createContext(null);

async function fetchPermissions(role) {
  return getPermissionsForRole(role);
}

export function PermissionProvider({ children }) {
  const { user, isAuthenticated } = useAuth();
  const queryClient = useQueryClient();

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: [...QUERY_KEYS.permissions, user?.id, user?.role],
    queryFn: () => fetchPermissions(user.role),
    enabled: isAuthenticated && Boolean(user?.role),
    staleTime: 30_000,
  });

  const permissionMap = useMemo(
    () => buildPermissionMap(data?.permissions ?? []),
    [data?.permissions]
  );

  const can = useCallback((permission) => checkPermission(permissionMap, permission), [permissionMap]);

  const canAny = useCallback(
    (permissions, mode = 'any') =>
      mode === 'all'
        ? checkAllPermissions(permissionMap, permissions)
        : checkAnyPermission(permissionMap, permissions),
    [permissionMap]
  );

  const canAll = useCallback(
    (permissions) => checkAllPermissions(permissionMap, permissions),
    [permissionMap]
  );

  const refresh = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: QUERY_KEYS.permissions });
    refetch();
  }, [queryClient, refetch]);

  const value = useMemo(
    () => ({
      permissions: data?.permissions ?? [],
      role: data?.role ?? user?.role,
      permissionMap,
      isLoading: isAuthenticated && isLoading,
      error,
      can,
      canAny,
      canAll,
      refresh,
    }),
    [data, user?.role, permissionMap, isAuthenticated, isLoading, error, can, canAny, canAll, refresh]
  );

  return <PermissionContext.Provider value={value}>{children}</PermissionContext.Provider>;
}

export function usePermissionContext() {
  const ctx = useContext(PermissionContext);
  if (!ctx) throw new Error('usePermissionContext must be used within PermissionProvider');
  return ctx;
}

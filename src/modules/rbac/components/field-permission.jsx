'use client';

import { usePermission } from '@/modules/rbac/hooks/use-permission';

/**
 * Field-level permission wrapper — hides sensitive fields (e.g. salary).
 */
export function FieldPermission({ permission, children, fallback = null }) {
  const { allowed, isLoading } = usePermission(permission);
  if (isLoading) return null;
  if (!allowed) return fallback;
  return children;
}

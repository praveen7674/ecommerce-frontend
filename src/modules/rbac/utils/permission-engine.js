/**
 * Centralized permission engine — single source of truth for authorization logic.
 * Memoized maps ensure O(1) lookups after initial build.
 */

export function buildPermissionMap(permissions = []) {
  const map = Object.create(null);
  for (const permission of permissions) {
    map[permission] = true;
  }
  return map;
}

export function checkPermission(map, permission) {
  if (!permission) return true;
  return Boolean(map[permission]);
}

export function checkAnyPermission(map, permissions = []) {
  if (!permissions.length) return true;
  return permissions.some((p) => map[p]);
}

export function checkAllPermissions(map, permissions = []) {
  if (!permissions.length) return true;
  return permissions.every((p) => map[p]);
}

export function mergePermissionMaps(...maps) {
  const merged = Object.create(null);
  for (const map of maps) {
    for (const key of Object.keys(map)) {
      merged[key] = true;
    }
  }
  return merged;
}

export function resolveFieldVisibility(map, fieldPermission) {
  return checkPermission(map, fieldPermission);
}

export function resolveActionState(map, actionPermission) {
  return {
    allowed: checkPermission(map, actionPermission),
    disabled: !checkPermission(map, actionPermission),
  };
}

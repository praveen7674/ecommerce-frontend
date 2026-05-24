import { PROTECTED_ROUTES } from '@/shared/constants/routes';

export function getRequiredPermissionsForPath(pathname) {
  const match = PROTECTED_ROUTES.find((route) => pathname.startsWith(route.path));
  return match?.permissions ?? [];
}

export function canAccessRoute(permissionMap, pathname) {
  const required = getRequiredPermissionsForPath(pathname);
  if (!required.length) return true;
  return required.some((p) => permissionMap[p]);
}

export const ALL_PERMISSIONS = [
  'user.read',
  'user.create',
  'user.update',
  'user.delete',
  'product.read',
  'product.create',
  'product.update',
  'product.delete',
  'dashboard.view',
  'analytics.view',
  'employee.salary.read',
];

export const ROLE_PERMISSIONS = {
  admin: ALL_PERMISSIONS,

  manager: [
    'user.read',
    'product.read',
    'product.create',
    'product.update',
    'dashboard.view',
    'analytics.view',
  ],

  employee: [
    'product.read',
    'dashboard.view',
    "analytics.view"
  ],
};

export function getPermissions(role) {
  return ROLE_PERMISSIONS[role] || [];
}
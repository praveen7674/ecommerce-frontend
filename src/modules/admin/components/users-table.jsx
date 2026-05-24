'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { Button } from '@/shared/components/ui/button';
import { PermissionGuard } from '@/modules/rbac/components/permission-guard';
import { FieldPermission } from '@/modules/rbac/components/field-permission';
import { RouteGuard } from '@/modules/rbac/components/route-guard';
import { MOCK_USERS } from '@/mocks/data/users';
import { ROLE_LABELS } from '@/modules/rbac/constants/roles';
import { formatCurrency } from '@/shared/lib/utils';

const SALARY_DATA = {
  '1': 250000,
  '2': 120000,
  '3': 85000,
  '4': 55000,
};

export function UsersTable() {
  return (
    <RouteGuard>
      <div className="mx-auto max-w-5xl px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold">User Management</h1>
        <Card>
          <CardHeader>
            <CardTitle>Users</CardTitle>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Email</th>
                  <th className="p-3 text-left">Role</th>
                  <FieldPermission permission="employee.salary.read">
                    <th className="p-3 text-left">Salary</th>
                  </FieldPermission>
                  <th className="p-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {MOCK_USERS.map((user) => (
                  <tr key={user.id} className="border-b">
                    <td className="p-3">{user.name}</td>
                    <td className="p-3">{user.email}</td>
                    <td className="p-3">{ROLE_LABELS[user.role]}</td>
                    <FieldPermission permission="employee.salary.read">
                      <td className="p-3">{formatCurrency(SALARY_DATA[user.id])}</td>
                    </FieldPermission>
                    <td className="p-3">
                      <PermissionGuard permission="user.update">
                        <Button size="sm" variant="outline">
                          Edit
                        </Button>
                      </PermissionGuard>
                      <PermissionGuard
                        permission="user.delete"
                      >
                        <Button size="sm" variant="destructive" className="ml-2">
                          Delete
                        </Button>
                      </PermissionGuard>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </RouteGuard>
  );
}

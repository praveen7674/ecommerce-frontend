'use client';

import { useState } from 'react';
import { Copy, LayoutDashboard, Pencil, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { EmptyState } from '@/shared/components/empty-state';
import {
  useDashboardList,
  useCreateDashboard,
  useDeleteDashboard,
} from '@/modules/dashboard-builder/hooks/use-dashboard';
import { getShareableUrl } from '@/modules/dashboard-builder/persistence/dashboard-storage';
import { Skeleton } from '@/shared/components/ui/skeleton';

function formatDate(iso) {
  try {
    return new Intl.DateTimeFormat('en-US', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }).format(new Date(iso));
  } catch {
    return '—';
  }
}

export function DashboardListTable({ onOpen }) {
  const { data: dashboards = [], isLoading } = useDashboardList();
  const createMutation = useCreateDashboard();
  const deleteMutation = useDeleteDashboard();
  const [newName, setNewName] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  const handleCreate = async (e) => {
    e.preventDefault();
    const name = newName.trim() || 'New dashboard';
    const created = await createMutation.mutateAsync(name);
    setNewName('');
    onOpen(created.id);
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    await deleteMutation.mutateAsync(id);
  };

  const handleCopyLink = (id) => {
    navigator.clipboard.writeText(getShareableUrl(id));
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl space-y-4 p-8">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Dashboards</h1>
          <p className="mt-1 text-zinc-500">Create, save, and open multiple layouts</p>
        </div>
        <form onSubmit={handleCreate} className="flex w-full max-w-md gap-2 sm:w-auto">
          <Input
            placeholder="New dashboard name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <Button type="submit" disabled={createMutation.isPending}>
            <Plus className="h-4 w-4" />
            Create
          </Button>
        </form>
      </div>

      {dashboards.length === 0 ? (
        <EmptyState
          icon={LayoutDashboard}
          title="No dashboards yet"
          description="Create your first dashboard to get started."
        />
      ) : (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Saved layouts</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto p-0 sm:p-0">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-zinc-50 text-left dark:bg-zinc-900">
                  <th className="p-4 font-medium">Name</th>
                  <th className="p-4 font-medium">Widgets</th>
                  <th className="p-4 font-medium">Last updated</th>
                  <th className="p-4 text-right font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {dashboards.map((row) => (
                  <tr key={row.id} className="border-b last:border-0">
                    <td className="p-4 font-medium">{row.name}</td>
                    <td className="p-4 text-zinc-600">{row.widgetCount}</td>
                    <td className="p-4 text-zinc-600">{formatDate(row.updatedAt)}</td>
                    <td className="p-4">
                      <div className="flex justify-end gap-1">
                        <Button size="sm" variant="default" onClick={() => onOpen(row.id)}>
                          <Pencil className="h-3.5 w-3.5" />
                          Open
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleCopyLink(row.id)}
                        >
                          <Copy className="h-3.5 w-3.5" />
                          {copiedId === row.id ? 'Copied' : 'Link'}
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="text-red-600 hover:text-red-700"
                          onClick={() => handleDelete(row.id, row.name)}
                          disabled={deleteMutation.isPending}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      <p className="mt-4 text-center text-sm text-zinc-500">
        Shared dashboards open at{' '}
        <code className="rounded bg-zinc-100 px-1 dark:bg-zinc-800">/dashboard/share/[id]</code>
      </p>
    </div>
  );
}

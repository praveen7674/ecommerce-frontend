'use client';

import { useState } from 'react';
import { Skeleton } from '@/shared/components/ui/skeleton';
import { useDashboard } from '@/modules/dashboard-builder/hooks/use-dashboard';
import { DashboardCanvas } from '@/modules/dashboard-builder/layouts/dashboard-canvas';
import { DashboardListTable } from '@/modules/dashboard-builder/components/dashboard-list-table';
import { RouteGuard } from '@/modules/rbac/components/route-guard';

export function DashboardPageClient({ dashboardId: initialId = null }) {
  const [view, setView] = useState(initialId ? 'edit' : 'list');
  const [activeId, setActiveId] = useState(initialId);

  const { data: dashboard, isLoading } = useDashboard(activeId, {
    enabled: view === 'edit' && Boolean(activeId),
  });

  const openDashboard = (id) => {
    setActiveId(id);
    setView('edit');
  };

  const backToList = () => {
    setView('list');
    setActiveId(null);
  };

  return (
    <RouteGuard>
      {view === 'list' && <DashboardListTable onOpen={openDashboard} />}

      {view === 'edit' && (
        <>
          {isLoading || !dashboard ? (
            <div className="mx-auto max-w-7xl space-y-4 p-8">
              <Skeleton className="h-10 w-64" />
              <Skeleton className="h-96 w-full" />
            </div>
          ) : (
            <DashboardCanvas
              key={dashboard.id}
              initialDashboard={dashboard}
              onBack={backToList}
            />
          )}
        </>
      )}
    </RouteGuard>
  );
}

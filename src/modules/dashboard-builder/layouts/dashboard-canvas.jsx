'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { Button } from '@/shared/components/ui/button';
import { Input } from '@/shared/components/ui/input';
import { WidgetWrapper } from '@/modules/dashboard-builder/widgets/widget-wrapper';
import { WidgetMarketplace } from '@/modules/dashboard-builder/marketplace/widget-marketplace';
import { useSaveDashboard, useDuplicateDashboard } from '@/modules/dashboard-builder/hooks/use-dashboard';
import { getShareableUrl } from '@/modules/dashboard-builder/persistence/dashboard-storage';
import { ArrowLeft, Copy, Save, Share2 } from 'lucide-react';
import '@/modules/dashboard-builder/registry/register-widgets';

const GridLayout = dynamic(() => import('react-grid-layout').then((mod) => mod.default), {
  ssr: false,
  loading: () => <div className="h-96 animate-pulse rounded-lg bg-zinc-100" />,
});

const COLS = 12;
const ROW_HEIGHT = 60;

export function DashboardCanvas({ initialDashboard, onBack }) {
  const [dashboard, setDashboard] = useState(initialDashboard);
  const [saveMessage, setSaveMessage] = useState('');
  const saveMutation = useSaveDashboard();
  const duplicateMutation = useDuplicateDashboard();

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));

  useEffect(() => {
    setDashboard(initialDashboard);
  }, [initialDashboard]);

  const layout = useMemo(
    () =>
      dashboard.widgets.map((w) => ({
        i: w.id,
        x: w.x,
        y: w.y,
        w: w.w,
        h: w.h,
        minW: 2,
        minH: 2,
      })),
    [dashboard.widgets]
  );

  const handleLayoutChange = useCallback((newLayout) => {
    setDashboard((prev) => ({
      ...prev,
      widgets: prev.widgets.map((widget) => {
        const item = newLayout.find((l) => l.i === widget.id);
        if (!item) return widget;
        return { ...widget, x: item.x, y: item.y, w: item.w, h: item.h };
      }),
    }));
  }, []);

  const addWidget = useCallback((type) => {
    const id = `w${Date.now()}`;
    setDashboard((prev) => ({
      ...prev,
      widgets: [...prev.widgets, { id, type, x: 0, y: Infinity, w: 4, h: 3, config: {} }],
    }));
  }, []);

  const handleSave = async () => {
    await saveMutation.mutateAsync(dashboard);
    setSaveMessage('Saved');
    setTimeout(() => setSaveMessage(''), 2000);
  };

  const handleSaveAsNew = async () => {
    const name = window.prompt('Name for the new dashboard', `${dashboard.name} (copy)`);
    if (!name) return;
    const copy = await duplicateMutation.mutateAsync({ sourceId: dashboard.id, name });
    if (copy) {
      setDashboard(copy);
      setSaveMessage('Saved as new layout');
      setTimeout(() => setSaveMessage(''), 2000);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(getShareableUrl(dashboard.id));
    setSaveMessage('Link copied');
    setTimeout(() => setSaveMessage(''), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {onBack && (
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4" />
              All dashboards
            </Button>
          )}
          <div>
            <Input
              value={dashboard.name}
              onChange={(e) => setDashboard((prev) => ({ ...prev, name: e.target.value }))}
              className="h-10 max-w-xs text-lg font-bold"
            />
            <p className="mt-1 text-sm text-zinc-500">Drag, resize, and save your layout</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {saveMessage && <span className="text-sm text-green-600">{saveMessage}</span>}
          <Button variant="outline" onClick={handleShare}>
            <Share2 className="h-4 w-4" />
            Share
          </Button>
          <Button variant="outline" onClick={handleSaveAsNew} disabled={duplicateMutation.isPending}>
            <Copy className="h-4 w-4" />
            Save as new
          </Button>
          <Button onClick={handleSave} disabled={saveMutation.isPending}>
            <Save className="h-4 w-4" />
            {saveMutation.isPending ? 'Saving...' : 'Save'}
          </Button>
        </div>
      </div>
      <div className="grid gap-8 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <WidgetMarketplace onAddWidget={addWidget} />
        </div>
        <div className="lg:col-span-3">
          <DndContext sensors={sensors} collisionDetection={closestCenter}>
            <GridLayout
              className="layout"
              layout={layout}
              cols={COLS}
              rowHeight={ROW_HEIGHT}
              width={900}
              onLayoutChange={handleLayoutChange}
              draggableHandle=".widget-drag-handle"
              isDraggable
              isResizable
            >
              {dashboard.widgets.map((widget) => (
                <div
                  key={widget.id}
                  className="rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"
                >
                  <div className="widget-drag-handle cursor-move border-b px-2 py-1 text-xs text-zinc-400">
                    ⋮⋮ {widget.type}
                  </div>
                  <div className="h-[calc(100%-24px)] p-2">
                    <WidgetWrapper widget={widget} />
                  </div>
                </div>
              ))}
            </GridLayout>
          </DndContext>
        </div>
      </div>
    </div>
  );
}

'use client';

import { Suspense, lazy, useMemo } from 'react';
import { ErrorBoundary } from '@/shared/components/error-boundary';
import { Skeleton } from '@/shared/components/ui/skeleton';
import { getWidget } from '@/modules/dashboard-builder/registry/widget-registry';

const widgetCache = new Map();

function getLazyWidget(type) {
  if (!widgetCache.has(type)) {
    const def = getWidget(type);
    if (!def) return null;
    widgetCache.set(type, lazy(def.load));
  }
  return widgetCache.get(type);
}

export function WidgetWrapper({ widget }) {
  const LazyWidget = useMemo(() => getLazyWidget(widget.type), [widget.type]);

  if (!LazyWidget) {
    return (
      <div className="flex h-full items-center justify-center rounded-lg border border-dashed p-4 text-sm text-zinc-500">
        Unknown widget: {widget.type}
      </div>
    );
  }

  return (
    <ErrorBoundary>
      <Suspense fallback={<Skeleton className="h-full w-full" />}>
        <LazyWidget config={widget.config} widgetId={widget.id} />
      </Suspense>
    </ErrorBoundary>
  );
}

'use client';

import { PackageOpen } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';

export function EmptyState({
  icon: Icon = PackageOpen,
  title = 'No data found',
  description = 'Try adjusting your filters or check back later.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
      <div className="rounded-full bg-zinc-100 p-4 dark:bg-zinc-800">
        <Icon className="h-10 w-10 text-zinc-400" />
      </div>
      <div className="space-y-1">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="max-w-sm text-sm text-zinc-500">{description}</p>
      </div>
      {actionLabel && onAction && (
        <Button onClick={onAction} variant="outline">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

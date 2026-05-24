'use client';

import { memo } from 'react';
import { TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { formatCurrency } from '@/shared/lib/utils';

function StatsWidgetComponent({ config }) {
  const value = config?.title?.includes('Orders') ? '1,284' : formatCurrency(128450);
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">{config?.title || 'Metric'}</CardTitle>
        <TrendingUp className="h-4 w-4 text-green-500" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        <p className="text-xs text-zinc-500">+12.5% from last month</p>
      </CardContent>
    </Card>
  );
}

export default memo(StatsWidgetComponent);

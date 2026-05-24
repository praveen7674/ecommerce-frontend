'use client';

import { memo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { motion } from 'framer-motion';

const DATA = [40, 65, 45, 80, 55, 90, 70, 95, 60, 85, 75, 100];

function RevenueChartWidgetComponent() {
  const max = Math.max(...DATA);
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-sm font-medium">Revenue Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex h-40 items-end gap-1">
          {DATA.map((value, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${(value / max) * 100}%` }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="flex-1 rounded-t bg-zinc-900 dark:bg-zinc-100"
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default memo(RevenueChartWidgetComponent);

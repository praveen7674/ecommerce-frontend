'use client';

import { memo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';

const ACTIVITIES = [
  { user: 'Sarah Chen', action: 'created order #1284', time: '2m ago' },
  { user: 'Mike Johnson', action: 'updated product inventory', time: '15m ago' },
  { user: 'Admin', action: 'changed user permissions', time: '1h ago' },
  { user: 'Lisa Park', action: 'completed checkout', time: '2h ago' },
  { user: 'System', action: 'ran daily backup', time: '4h ago' },
];

function ActivityWidgetComponent() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {ACTIVITIES.map((item, i) => (
          <div key={i} className="flex justify-between gap-2 text-sm">
            <div>
              <span className="font-medium">{item.user}</span>
              <span className="text-zinc-500"> {item.action}</span>
            </div>
            <span className="shrink-0 text-xs text-zinc-400">{item.time}</span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export default memo(ActivityWidgetComponent);

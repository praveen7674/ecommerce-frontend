'use client';

import { memo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card';

const ROWS = [
  { id: 'ORD-001', customer: 'Acme Corp', amount: '$2,400', status: 'Completed' },
  { id: 'ORD-002', customer: 'Globex Inc', amount: '$1,850', status: 'Processing' },
  { id: 'ORD-003', customer: 'Initech', amount: '$3,200', status: 'Completed' },
  { id: 'ORD-004', customer: 'Umbrella Co', amount: '$980', status: 'Pending' },
];

function TableWidgetComponent({ config }) {
  return (
    <Card className="h-full overflow-hidden">
      <CardHeader>
        <CardTitle className="text-sm font-medium">{config?.title || 'Data Table'}</CardTitle>
      </CardHeader>
      <CardContent className="overflow-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b bg-zinc-50 dark:bg-zinc-900">
              <th className="p-3 text-left">Order</th>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.id} className="border-b">
                <td className="p-3">{row.id}</td>
                <td className="p-3">{row.customer}</td>
                <td className="p-3">{row.amount}</td>
                <td className="p-3">{row.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  );
}

export default memo(TableWidgetComponent);

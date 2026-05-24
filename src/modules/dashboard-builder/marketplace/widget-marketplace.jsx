'use client';

import { Plus } from 'lucide-react';
import { Button } from '@/shared/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/components/ui/card';
import { getMarketplaceWidgets } from '@/modules/dashboard-builder/registry/widget-registry';
import { usePermissionContext } from '@/modules/rbac/providers/permission-provider';

export function WidgetMarketplace({ onAddWidget }) {
  const { can } = usePermissionContext();
  const widgets = getMarketplaceWidgets(can);

  return (
    <div className="space-y-4">
      <h3 className="font-semibold">Widget Marketplace</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {widgets.map((widget) => (
          <Card key={widget.type} className="cursor-pointer transition-shadow hover:shadow-md">
            <CardHeader className="p-4 pb-2">
              <CardTitle className="text-sm">{widget.name}</CardTitle>
              <CardDescription className="text-xs">{widget.description}</CardDescription>
            </CardHeader>
            <CardContent className="p-4 pt-0">
              <Button size="sm" variant="outline" onClick={() => onAddWidget(widget.type)}>
                <Plus className="h-4 w-4" />
                Add widget
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

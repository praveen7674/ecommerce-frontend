import { registerWidget } from '@/modules/dashboard-builder/registry/widget-registry';

registerWidget({
  type: 'stats',
  name: 'Stats Card',
  description: 'Display KPI metrics',
  permission: 'analytics.view',
  load: () => import('@/modules/dashboard-builder/widgets/stats-widget'),
});

registerWidget({
  type: 'revenue-chart',
  name: 'Revenue Chart',
  description: 'Revenue trends over time',
  permission: 'analytics.view',
  load: () => import('@/modules/dashboard-builder/widgets/revenue-chart-widget'),
});

registerWidget({
  type: 'table',
  name: 'Data Table',
  description: 'Tabular data display',
  permission: 'dashboard.view',
  load: () => import('@/modules/dashboard-builder/widgets/table-widget'),
});

registerWidget({
  type: 'activity',
  name: 'Activity Feed',
  description: 'Recent activity stream',
  permission: 'dashboard.view',
  load: () => import('@/modules/dashboard-builder/widgets/activity-widget'),
});

export const DEFAULT_DASHBOARD_LAYOUT = {
  id: 'default',
  name: 'My Dashboard',
  widgets: [
    { id: 'w1', type: 'stats', x: 0, y: 0, w: 3, h: 2, config: { title: 'Total Revenue' } },
    { id: 'w2', type: 'stats', x: 3, y: 0, w: 3, h: 2, config: { title: 'Orders' } },
    { id: 'w3', type: 'revenue-chart', x: 6, y: 0, w: 6, h: 4, config: {} },
    { id: 'w4', type: 'table', x: 0, y: 2, w: 6, h: 4, config: { title: 'Recent Orders' } },
    { id: 'w5', type: 'activity', x: 6, y: 4, w: 6, h: 4, config: {} },
  ],
};

export const WIDGET_MARKETPLACE = [
  { type: 'stats', name: 'Stats Card', description: 'KPI metric display', permission: 'analytics.view' },
  { type: 'revenue-chart', name: 'Revenue Chart', description: 'Revenue over time', permission: 'analytics.view' },
  { type: 'table', name: 'Data Table', description: 'Tabular data view', permission: 'dashboard.view' },
  { type: 'activity', name: 'Activity Feed', description: 'Recent activity stream', permission: 'dashboard.view' },
];

const dashboardsStore = new Map();
dashboardsStore.set('default', DEFAULT_DASHBOARD_LAYOUT);

export function getDashboard(id) {
  return dashboardsStore.get(id) || null;
}

export function saveDashboard(dashboard) {
  dashboardsStore.set(dashboard.id, dashboard);
  return dashboard;
}

export function listDashboards() {
  return Array.from(dashboardsStore.values());
}

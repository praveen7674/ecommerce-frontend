import { DashboardPageClient } from '@/modules/dashboard-builder/components/dashboard-page-client';

export default async function SharedDashboardPage({ params }) {
  const { id } = await params;
  return <DashboardPageClient dashboardId={id} />;
}

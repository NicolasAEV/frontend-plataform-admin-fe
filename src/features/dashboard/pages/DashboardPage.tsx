import { DashboardContainer } from '../containers/DashboardContainer';

/**
 * Dashboard Page
 *
 * Route component that renders the dashboard container.
 * Following the Container/Presentational pattern:
 * Page → Container (data logic) → Presentational (UI)
 */
export function DashboardPage() {
  return <DashboardContainer />;
}

/**
 * Dashboard Feature Index
 *
 * Main entry point for the dashboard feature module.
 * Exports all public-facing components, hooks, and pages.
 */

// Pages
export { DashboardPage } from './pages';

// Containers (for direct usage if needed)
export { DashboardContainer } from './containers';

// Hooks (for reuse in other features)
export {
  useDashboardClients,
  useDashboardGrowthStats,
  useDashboardRoutines,
  useDashboardNutrition,
} from './hooks';

// Components (presentational components can be exported for reuse)
export { DashboardView, StatsGrid, RecentClients, QuickActions } from './components';

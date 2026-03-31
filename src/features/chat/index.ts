/**
 * Chat Feature Index
 *
 * Main entry point for the chat feature module.
 * Exports all public-facing components, hooks, and pages.
 */

// Pages
export { AIChatPage } from './pages';

// Containers (for direct usage if needed)
export { AIChatContainer } from './containers';

// Hooks (for reuse in other features)
export { useGeneratePlan } from './hooks';

// Components (presentational components can be exported for reuse)
export {
  AIChatForm,
  PlanTypeSelector,
  FileUploadArea,
  RoutinePlanView,
  NutritionPlanView,
  ResultsPanel,
} from './components';

// API Hooks
export {
  useNutritionPlans,
  useNutritionPlan,
  useCreateNutritionPlan,
  useUpdateNutritionPlan,
  useDeleteNutritionPlan,
  useAssignNutritionPlan,
  useArchiveNutritionPlan,
  useUnarchiveNutritionPlan,
  useClientNutritionAssignments,
  useUpdateNutritionAssignment,
  useRemoveNutritionAssignment,
} from './useNutrition';

// Custom Page Hooks
export { useNutritionPageState, type ArchiveFilter } from './useNutritionPageState';
export { useNutritionForm } from './useNutritionForm';
export { useMacroCalculator } from './useMacroCalculator';
export { useNutritionAssignPage } from './useNutritionAssignPage';
export { useNutritionDetailPage, type MacroChartDataItem } from './useNutritionDetailPage';
export { useNutritionEditPage } from './useNutritionEditPage';

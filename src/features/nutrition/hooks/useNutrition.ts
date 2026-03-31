import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { NutritionService } from '@/services/nutrition/nutrition.service';
import { CreateNutritionPlanDto, UpdateNutritionPlanDto, AssignNutritionPlanDto, UpdateNutritionAssignmentDto } from '@/lib/schemas/nutrition.schema';

/**
 * Nutrition Hooks - React Query Integration Layer
 *
 * Responsibilities:
 * - React Query setup (useQuery, useMutation)
 * - Cache invalidation strategies
 * - Query key management
 *
 * Does NOT handle:
 * - Business logic (delegated to NutritionService)
 * - HTTP calls (delegated to API layer via Service)
 * - UI logic (handled by components)
 */

// ==================== Queries ====================

export const useNutritionPlans = (page = 1, limit = 10, archiveFilter: 'all' | 'active' | 'archived' = 'active') => {
  return useQuery({
    queryKey: ['nutrition-plans', page, limit, archiveFilter],
    queryFn: () => NutritionService.getPlans(page, limit, archiveFilter),
  });
};

export const useNutritionPlan = (id: string) => {
  return useQuery({
    queryKey: ['nutrition-plan', id],
    queryFn: () => NutritionService.getPlan(id),
    enabled: !!id,
  });
};

export const useClientNutritionAssignments = (clientId: string) => {
  return useQuery({
    queryKey: ['nutrition-assignments', clientId],
    queryFn: () => NutritionService.getClientAssignments(clientId),
    enabled: !!clientId,
  });
};

// ==================== Mutations - CRUD ====================

export const useCreateNutritionPlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateNutritionPlanDto) => NutritionService.createPlan(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['nutrition-plans'] });
    },
  });
};

export const useUpdateNutritionPlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateNutritionPlanDto }) =>
      NutritionService.updatePlan(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['nutrition-plans'] });
      queryClient.invalidateQueries({ queryKey: ['nutrition-plan', variables.id] });
    },
  });
};

export const useDeleteNutritionPlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => NutritionService.deletePlan(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['nutrition-plans'] });
    },
  });
};

// ==================== Mutations - Archive ====================

export const useArchiveNutritionPlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => NutritionService.archivePlan(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['nutrition-plans'] });
      queryClient.invalidateQueries({ queryKey: ['nutrition-plan', id] });
    },
  });
};

export const useUnarchiveNutritionPlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => NutritionService.unarchivePlan(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['nutrition-plans'] });
      queryClient.invalidateQueries({ queryKey: ['nutrition-plan', id] });
    },
  });
};

// ==================== Mutations - Assignments ====================

export const useAssignNutritionPlan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AssignNutritionPlanDto) => NutritionService.assignPlan(data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['nutrition-assignments'] });
      queryClient.invalidateQueries({ queryKey: ['nutrition-assignments', variables.clientId] });
      queryClient.invalidateQueries({ queryKey: ['nutrition-plans'] });
    },
  });
};

export const useUpdateNutritionAssignment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ assignmentId, data }: { assignmentId: string; data: UpdateNutritionAssignmentDto }) =>
      NutritionService.updateAssignment(assignmentId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['nutrition-assignments'] });
    },
  });
};

export const useRemoveNutritionAssignment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (assignmentId: string) => NutritionService.removeAssignment(assignmentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['nutrition-assignments'] });
      queryClient.invalidateQueries({ queryKey: ['client-nutrition-history'] });
      queryClient.invalidateQueries({ queryKey: ['nutrition-plans'] });
    },
  });
};

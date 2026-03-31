import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { RoutineService } from '@/services/routines/routine.service';
import { CreateRoutineDto, UpdateRoutineDto, AssignRoutineDto, UpdateRoutineAssignmentDto } from '@/lib/schemas/routine.schema';

/**
 * Routine Hooks - React Query Integration Layer
 *
 * Responsibilities:
 * - React Query setup (useQuery, useMutation)
 * - Cache invalidation strategies
 * - Query key management
 *
 * Does NOT handle:
 * - Business logic (delegated to RoutineService)
 * - HTTP calls (delegated to API layer via Service)
 * - UI logic (handled by components)
 */

// ==================== Queries ====================

export const useRoutines = (page = 1, limit = 10, archiveFilter: 'all' | 'active' | 'archived' = 'active') => {
  return useQuery({
    queryKey: ['routines', page, limit, archiveFilter],
    queryFn: () => RoutineService.getRoutines(page, limit, archiveFilter),
  });
};

export const useRoutine = (id: string) => {
  return useQuery({
    queryKey: ['routine', id],
    queryFn: () => RoutineService.getRoutine(id),
    enabled: !!id,
  });
};

export const useClientRoutineAssignments = (clientId: string) => {
  return useQuery({
    queryKey: ['routine-assignments', clientId],
    queryFn: () => RoutineService.getClientAssignments(clientId),
    enabled: !!clientId,
  });
};

// ==================== Mutations - CRUD ====================

export const useCreateRoutine = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateRoutineDto) => RoutineService.createRoutine(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['routines'] });
    },
  });
};

export const useUpdateRoutine = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateRoutineDto }) =>
      RoutineService.updateRoutine(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['routines'] });
      queryClient.invalidateQueries({ queryKey: ['routine', variables.id] });
    },
  });
};

export const useDeleteRoutine = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => RoutineService.deleteRoutine(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['routines'] });
    },
  });
};

// ==================== Mutations - Archive ====================

export const useArchiveRoutine = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => RoutineService.archiveRoutine(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['routines'] });
      queryClient.invalidateQueries({ queryKey: ['routine', id] });
    },
  });
};

export const useUnarchiveRoutine = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => RoutineService.unarchiveRoutine(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['routines'] });
      queryClient.invalidateQueries({ queryKey: ['routine', id] });
    },
  });
};

// ==================== Mutations - Assignments ====================

export const useAssignRoutine = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AssignRoutineDto) => RoutineService.assignRoutine(data),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['routine-assignments'] });
      queryClient.invalidateQueries({ queryKey: ['routine-assignments', variables.clientId] });
      queryClient.invalidateQueries({ queryKey: ['routines'] });
    },
  });
};

export const useUpdateRoutineAssignment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ assignmentId, data }: { assignmentId: string; data: UpdateRoutineAssignmentDto }) =>
      RoutineService.updateAssignment(assignmentId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['routine-assignments'] });
    },
  });
};

export const useRemoveRoutineAssignment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (assignmentId: string) => RoutineService.removeAssignment(assignmentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['routine-assignments'] });
      queryClient.invalidateQueries({ queryKey: ['client-routine-history'] });
      queryClient.invalidateQueries({ queryKey: ['routines'] });
    },
  });
};

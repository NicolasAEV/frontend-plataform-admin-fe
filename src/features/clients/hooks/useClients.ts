import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ClientService } from '@/services/clients/client.service';
import { CreateClientDto, UpdateClientDto, CreateProgressDto } from '@/lib/schemas/client.schema';

/**
 * Client Hooks - React Query Integration Layer
 *
 * Responsibilities:
 * - React Query setup (useQuery, useMutation)
 * - Cache invalidation strategies
 * - Query key management
 *
 * Does NOT handle:
 * - Business logic (delegated to ClientService)
 * - HTTP calls (delegated to API layer via Service)
 * - UI logic (handled by components)
 */

// ==================== Queries ====================

export const useClients = (page = 1, limit = 10) => {
  return useQuery({
    queryKey: ['clients', page, limit],
    queryFn: () => ClientService.getClients(page, limit),
  });
};

export const useClient = (id: string) => {
  return useQuery({
    queryKey: ['client', id],
    queryFn: () => ClientService.getClient(id),
    enabled: !!id,
  });
};

export const useClientProgress = (clientId: string) => {
  return useQuery({
    queryKey: ['client-progress', clientId],
    queryFn: () => ClientService.getProgress(clientId),
    enabled: !!clientId,
  });
};

export const useClientRoutineHistory = (clientId: string) => {
  return useQuery({
    queryKey: ['client-routine-history', clientId],
    queryFn: () => ClientService.getRoutineHistory(clientId),
    enabled: !!clientId,
  });
};

export const useClientNutritionHistory = (clientId: string) => {
  return useQuery({
    queryKey: ['client-nutrition-history', clientId],
    queryFn: () => ClientService.getNutritionHistory(clientId),
    enabled: !!clientId,
  });
};

// ==================== Mutations - CRUD ====================

export const useCreateClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateClientDto) => ClientService.createClient(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
    },
  });
};

export const useUpdateClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateClientDto }) =>
      ClientService.updateClient(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      queryClient.invalidateQueries({ queryKey: ['client', variables.id] });
    },
  });
};

export const useDeleteClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => ClientService.deleteClient(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
    },
  });
};

// ==================== Mutations - Status ====================

export const useActivateClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => ClientService.activateClient(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      queryClient.invalidateQueries({ queryKey: ['client', id] });
    },
  });
};

export const useDeactivateClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => ClientService.deactivateClient(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['clients'] });
      queryClient.invalidateQueries({ queryKey: ['client', id] });
    },
  });
};

// ==================== Mutations - Progress ====================

export const useAddProgress = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateProgressDto) => ClientService.addProgress(data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['client-progress', variables.clientId] });
    },
  });
};

export const useUpdateProgress = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ progressId, data }: { progressId: string; data: Partial<CreateProgressDto> }) =>
      ClientService.updateProgress(progressId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['client-progress'] });
    },
  });
};

export const useDeleteProgress = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (progressId: string) => ClientService.deleteProgress(progressId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['client-progress'] });
    },
  });
};

// ==================== Mutations - PDF Exports ====================

export const useExportRoutinePdf = () => {
  return useMutation({
    mutationFn: ({ clientId, assignmentId }: { clientId: string; assignmentId: string }) =>
      ClientService.downloadRoutinePdf(clientId, assignmentId),
  });
};

export const useExportNutritionPlanPdf = () => {
  return useMutation({
    mutationFn: ({ clientId, assignmentId }: { clientId: string; assignmentId: string }) =>
      ClientService.downloadNutritionPlanPdf(clientId, assignmentId),
  });
};

export const useExportCombinedPdf = () => {
  return useMutation({
    mutationFn: (clientId: string) => ClientService.downloadCombinedPdf(clientId),
  });
};

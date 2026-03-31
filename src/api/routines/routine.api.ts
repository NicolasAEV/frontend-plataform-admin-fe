import apiClient from '@/lib/api-client';
import {
  CreateRoutineDto,
  UpdateRoutineDto,
  AssignRoutineDto,
  UpdateRoutineAssignmentDto,
} from '@/lib/schemas/routine.schema';
import { Routine, RoutineAssignment } from '@/types/models.types';
import { PaginatedResponse } from '@/types/api.types';

export const routineApi = {
  getRoutines: async (page = 1, limit = 10, archiveFilter: 'all' | 'active' | 'archived' = 'active'): Promise<PaginatedResponse<Routine>> => {
    const response = await apiClient.get<PaginatedResponse<Routine>>('/routines', {
      params: { page, limit, archiveFilter },
    });
    return response.data;
  },

  getRoutine: async (id: string): Promise<Routine> => {
    const response = await apiClient.get<Routine>(`/routines/${id}`);
    return response.data;
  },

  createRoutine: async (data: CreateRoutineDto): Promise<Routine> => {
    const response = await apiClient.post<Routine>('/routines', data);
    return response.data;
  },

  updateRoutine: async (id: string, data: UpdateRoutineDto): Promise<Routine> => {
    const response = await apiClient.patch<Routine>(`/routines/${id}`, data);
    return response.data;
  },

  deleteRoutine: async (id: string): Promise<void> => {
    await apiClient.delete(`/routines/${id}`);
  },

  archiveRoutine: async (id: string): Promise<Routine> => {
    const response = await apiClient.patch<Routine>(`/routines/${id}/archive`);
    return response.data;
  },

  unarchiveRoutine: async (id: string): Promise<Routine> => {
    const response = await apiClient.patch<Routine>(`/routines/${id}/unarchive`);
    return response.data;
  },

  assignRoutine: async (data: AssignRoutineDto): Promise<RoutineAssignment> => {
    const response = await apiClient.post<RoutineAssignment>('/routines/assign', data);
    return response.data;
  },

  getClientAssignments: async (clientId: string): Promise<RoutineAssignment[]> => {
    const response = await apiClient.get<RoutineAssignment[]>(
      `/routines/client/${clientId}/assignments`
    );
    return response.data;
  },

  updateAssignment: async (
    assignmentId: string,
    data: UpdateRoutineAssignmentDto
  ): Promise<RoutineAssignment> => {
    const response = await apiClient.patch<RoutineAssignment>(
      `/routines/assignments/${assignmentId}`,
      data
    );
    return response.data;
  },

  removeAssignment: async (assignmentId: string): Promise<void> => {
    await apiClient.delete(`/routines/assignments/${assignmentId}`);
  },
};

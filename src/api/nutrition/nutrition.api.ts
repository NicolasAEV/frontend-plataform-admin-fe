import apiClient from '@/lib/api-client';
import {
  CreateNutritionPlanDto,
  UpdateNutritionPlanDto,
  AssignNutritionPlanDto,
  UpdateNutritionAssignmentDto,
} from '@/lib/schemas/nutrition.schema';
import { NutritionPlan, NutritionPlanAssignment } from '@/types/models.types';
import { PaginatedResponse } from '@/types/api.types';

export const nutritionApi = {
  getPlans: async (page = 1, limit = 10, archiveFilter: 'all' | 'active' | 'archived' = 'active'): Promise<PaginatedResponse<NutritionPlan>> => {
    const response = await apiClient.get<PaginatedResponse<NutritionPlan>>('/nutrition', {
      params: { page, limit, archiveFilter },
    });
    return response.data;
  },

  getPlan: async (id: string): Promise<NutritionPlan> => {
    const response = await apiClient.get<NutritionPlan>(`/nutrition/${id}`);
    return response.data;
  },

  createPlan: async (data: CreateNutritionPlanDto): Promise<NutritionPlan> => {
    const response = await apiClient.post<NutritionPlan>('/nutrition', data);
    return response.data;
  },

  updatePlan: async (id: string, data: UpdateNutritionPlanDto): Promise<NutritionPlan> => {
    const response = await apiClient.patch<NutritionPlan>(`/nutrition/${id}`, data);
    return response.data;
  },

  deletePlan: async (id: string): Promise<void> => {
    await apiClient.delete(`/nutrition/${id}`);
  },

  archivePlan: async (id: string): Promise<NutritionPlan> => {
    const response = await apiClient.patch<NutritionPlan>(`/nutrition/${id}/archive`);
    return response.data;
  },

  unarchivePlan: async (id: string): Promise<NutritionPlan> => {
    const response = await apiClient.patch<NutritionPlan>(`/nutrition/${id}/unarchive`);
    return response.data;
  },

  assignPlan: async (data: AssignNutritionPlanDto): Promise<NutritionPlanAssignment> => {
    const response = await apiClient.post<NutritionPlanAssignment>('/nutrition/assign', data);
    return response.data;
  },

  getClientAssignments: async (clientId: string): Promise<NutritionPlanAssignment[]> => {
    const response = await apiClient.get<NutritionPlanAssignment[]>(
      `/nutrition/client/${clientId}/assignments`
    );
    return response.data;
  },

  updateAssignment: async (
    assignmentId: string,
    data: UpdateNutritionAssignmentDto
  ): Promise<NutritionPlanAssignment> => {
    const response = await apiClient.patch<NutritionPlanAssignment>(
      `/nutrition/assignments/${assignmentId}`,
      data
    );
    return response.data;
  },

  removeAssignment: async (assignmentId: string): Promise<void> => {
    await apiClient.delete(`/nutrition/assignments/${assignmentId}`);
  },
};

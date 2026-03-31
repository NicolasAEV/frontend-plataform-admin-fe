import apiClient from '@/lib/api-client';
import {
  CreateClientDto,
  UpdateClientDto,
  CreateProgressDto,
} from '@/lib/schemas/client.schema';
import { Client, ClientProgress, RoutineAssignment, NutritionPlanAssignment, ClientGrowthStats } from '@/types/models.types';
import { PaginatedResponse } from '@/types/api.types';

export const clientApi = {
  getClients: async (page = 1, limit = 10): Promise<PaginatedResponse<Client>> => {
    const response = await apiClient.get<PaginatedResponse<Client>>('/clients', {
      params: { page, limit },
    });
    return response.data;
  },

  getGrowthStats: async (): Promise<ClientGrowthStats> => {
    const response = await apiClient.get<ClientGrowthStats>('/clients/growth-stats');
    return response.data;
  },

  getClient: async (id: string): Promise<Client> => {
    const response = await apiClient.get<Client>(`/clients/${id}`);
    return response.data;
  },

  createClient: async (data: CreateClientDto): Promise<Client> => {
    const response = await apiClient.post<Client>('/clients', data);
    return response.data;
  },

  updateClient: async (id: string, data: UpdateClientDto): Promise<Client> => {
    const response = await apiClient.patch<Client>(`/clients/${id}`, data);
    return response.data;
  },

  deleteClient: async (id: string): Promise<void> => {
    await apiClient.delete(`/clients/${id}`);
  },

  deactivateClient: async (id: string): Promise<Client> => {
    const response = await apiClient.patch<Client>(`/clients/${id}/deactivate`);
    return response.data;
  },

  activateClient: async (id: string): Promise<Client> => {
    const response = await apiClient.patch<Client>(`/clients/${id}/activate`);
    return response.data;
  },

  addProgress: async (data: CreateProgressDto): Promise<ClientProgress> => {
    const response = await apiClient.post<ClientProgress>('/clients/progress', data);
    return response.data;
  },

  getProgress: async (clientId: string): Promise<ClientProgress[]> => {
    const response = await apiClient.get<ClientProgress[]>(`/clients/${clientId}/progress`);
    return response.data;
  },

  updateProgress: async (progressId: string, data: Partial<CreateProgressDto>): Promise<ClientProgress> => {
    const response = await apiClient.patch<ClientProgress>(`/clients/progress/${progressId}`, data);
    return response.data;
  },

  deleteProgress: async (progressId: string): Promise<void> => {
    await apiClient.delete(`/clients/progress/${progressId}`);
  },

  getRoutineHistory: async (clientId: string): Promise<RoutineAssignment[]> => {
    const response = await apiClient.get<RoutineAssignment[]>(`/clients/${clientId}/routines/history`);
    return response.data;
  },

  getNutritionHistory: async (clientId: string): Promise<NutritionPlanAssignment[]> => {
    const response = await apiClient.get<NutritionPlanAssignment[]>(`/clients/${clientId}/nutrition/history`);
    return response.data;
  },

  exportRoutinePdf: async (clientId: string, assignmentId: string): Promise<Blob> => {
    const response = await apiClient.get(`/pdf/clients/${clientId}/routines/${assignmentId}`, {
      responseType: 'blob',
    });
    return response.data;
  },

  exportNutritionPlanPdf: async (clientId: string, assignmentId: string): Promise<Blob> => {
    const response = await apiClient.get(`/pdf/clients/${clientId}/nutrition/${assignmentId}`, {
      responseType: 'blob',
    });
    return response.data;
  },

  exportCombinedPdf: async (clientId: string): Promise<Blob> => {
    const response = await apiClient.get(`/pdf/clients/${clientId}/combined`, {
      responseType: 'blob',
    });
    return response.data;
  },

  // Chat endpoints (Read-only - write operations via WebSocket)
  getClientsWithUnreadMessages: async (): Promise<Array<{ id: string; firstName: string; lastName: string; email: string; unreadCount: number }>> => {
    const response = await apiClient.get('/clients/chat/unread');
    return response.data;
  },

  getChatMessages: async (clientId: string, limit?: number): Promise<Array<{ id: string; sender: 'client' | 'coach'; content: string; isRead: boolean; readAt: string | null; createdAt: string }>> => {
    const response = await apiClient.get(`/clients/${clientId}/chat/messages`, {
      params: { limit },
    });
    return response.data;
  },

  // DEPRECATED: Use WebSocket for sending messages
  sendChatMessage: async (_clientId: string, _content: string): Promise<never> => {
    throw new Error('sendChatMessage is deprecated. Use WebSocket to send messages.');
  },

  // DEPRECATED: Use WebSocket for marking messages as read
  markChatMessagesAsRead: async (_clientId: string): Promise<never> => {
    throw new Error('markChatMessagesAsRead is deprecated. Use WebSocket to mark messages as read.');
  },
};

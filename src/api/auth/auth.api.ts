import apiClient from '@/lib/api-client';
import { LoginDto, RegisterDto, ChangePasswordDto } from '@/lib/schemas/auth.schema';
import { AuthResponse, User } from '@/types/models.types';

export const authApi = {
  login: async (credentials: LoginDto): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
    return response.data;
  },

  register: async (data: RegisterDto): Promise<AuthResponse> => {
    const response = await apiClient.post<AuthResponse>('/auth/register', data);
    return response.data;
  },

  getProfile: async (): Promise<User> => {
    const response = await apiClient.get<User>('/auth/profile');
    return response.data;
  },

  changePassword: async (data: Omit<ChangePasswordDto, 'confirmPassword'>): Promise<{ message: string }> => {
    const response = await apiClient.patch<{ message: string }>('/auth/change-password', data);
    return response.data;
  },

  logout: async (): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>('/auth/logout');
    return response.data;
  },
};

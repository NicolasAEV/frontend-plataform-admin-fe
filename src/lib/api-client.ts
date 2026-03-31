import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { ApiError } from '@/types/api.types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add JWT token to requests
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = sessionStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors globally
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiError>) => {
    if (error.response?.status === 401) {
      // Don't auto-redirect for login/register attempts — let the UI handle errors there.
      const requestUrl = (error.config && (error.config as any).url) || '';
      const isAuthEndpoint = requestUrl.includes('/auth/login') || requestUrl.includes('/auth/register') || requestUrl.includes('/auth/facebook');
      const alreadyOnLogin = typeof globalThis !== 'undefined' && globalThis.location?.pathname === '/login';

      // If not an auth endpoint and the user is not already on the login page, perform redirect.
      if (!isAuthEndpoint && !alreadyOnLogin) {
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('user');
        globalThis.location.href = '/login';
      }
      // Otherwise, do not redirect — return the error so the calling code can show messages.
    }

    // Format error message
    const apiError: ApiError = {
      message: error.response?.data?.message || 'An unexpected error occurred',
      statusCode: error.response?.status || 500,
      error: error.response?.data?.error,
    };

    const errorInstance = new Error(apiError.message);
    Object.assign(errorInstance, apiError);
    return Promise.reject(errorInstance);
  }
);

export default apiClient;

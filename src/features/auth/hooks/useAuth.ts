import { useMutation, useQuery } from '@tanstack/react-query';
import { AuthService } from '@/services/auth/auth.service';
import { LoginDto, RegisterDto, ChangePasswordDto } from '@/lib/schemas/auth.schema';
import { useAuthStore } from '@/store/auth.store';
import { useNavigate } from 'react-router-dom';

/**
 * Auth Hooks - Application Layer
 *
 * Responsibilities:
 * - React Query setup for auth operations
 * - Integration with Zustand auth store
 * - Navigation after auth actions
 *
 * Does NOT handle:
 * - Business logic (delegated to AuthService)
 * - HTTP calls (delegated to API layer via Service)
 * - Token validation logic (handled by AuthService)
 */

// ==================== Queries ====================

export const useProfile = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  return useQuery({
    queryKey: ['profile'],
    queryFn: () => AuthService.getProfile(),
    enabled: isAuthenticated,
  });
};

// ==================== Mutations ====================

export const useLogin = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (credentials: LoginDto) => AuthService.login(credentials),
    onSuccess: (data) => {
      setAuth(data.user, data.access_token);
      navigate('/app/dashboard');
    },
  });
};

export const useRegister = () => {
  const setAuth = useAuthStore((state) => state.setAuth);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: (data: RegisterDto) => AuthService.register(data),
    onSuccess: (data) => {
      setAuth(data.user, data.access_token);
      navigate('/app/dashboard');
    },
  });
};

export const useChangePassword = () => {
  return useMutation({
    mutationFn: (data: ChangePasswordDto) =>
      AuthService.changePassword({
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      }),
  });
};

export const useLogout = () => {
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: () => AuthService.logout(),
    onSuccess: () => {
      clearAuth();
      navigate('/login');
    },
    onError: () => {
      // Even if the backend call fails, clear local state
      clearAuth();
      navigate('/login');
    },
  });
};

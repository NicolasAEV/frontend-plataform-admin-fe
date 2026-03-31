import { create } from 'zustand';
import { User } from '@/types/models.types';
import { AuthService } from '@/services/auth/auth.service';

/**
 * Auth Store - Global State Management
 *
 * Responsibilities:
 * - Store authentication state (user, token)
 * - Provide actions to update state
 * - React to state changes
 *
 * Does NOT handle:
 * - Business logic (delegated to AuthService)
 * - Direct storage operations (delegated to AuthService)
 * - HTTP calls (delegated to API via Service)
 */

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isInitialized: boolean;
  setAuth: (user: User, token: string) => void;
  clearAuth: () => void;
  initAuth: () => void;
}

// Load initial state from storage using AuthService
const getInitialState = () => {
  const authData = AuthService.loadAuthFromStorage();

  if (authData) {
    return {
      user: authData.user,
      token: authData.token,
      isAuthenticated: true,
    };
  }

  return {
    user: null,
    token: null,
    isAuthenticated: false,
  };
};

const initialState = getInitialState();

export const useAuthStore = create<AuthState>((set) => ({
  user: initialState.user,
  token: initialState.token,
  isAuthenticated: initialState.isAuthenticated,
  isInitialized: true,

  setAuth: (user: User, token: string) => {
    // Delegate storage logic to AuthService
    AuthService.saveAuthToStorage(user, token);
    set({ user, token, isAuthenticated: true });
  },

  clearAuth: () => {
    // Delegate storage logic to AuthService
    AuthService.clearAuthFromStorage();
    set({ user: null, token: null, isAuthenticated: false });
  },

  initAuth: () => {
    // Delegate loading logic to AuthService
    const authData = AuthService.loadAuthFromStorage();

    if (authData) {
      set({
        user: authData.user,
        token: authData.token,
        isAuthenticated: true,
        isInitialized: true,
      });
    } else {
      set({ isInitialized: true });
    }
  },
}));

import { authApi } from '@/api/auth/auth.api';
import { LoginDto, RegisterDto, ChangePasswordDto } from '@/lib/schemas/auth.schema';
import { User } from '@/types/models.types';

/**
 * Auth Service - Business Logic Layer
 *
 * Responsibilities:
 * - Authentication business logic
 * - User validation
 * - Token management helpers
 * - Password security checks
 *
 * Does NOT handle:
 * - React state (handled by Zustand store)
 * - Navigation (handled by hooks)
 * - HTTP calls directly (delegated to API layer)
 */
export class AuthService {
  // ==================== Authentication ====================

  static async login(credentials: LoginDto) {
    // Add any business logic here before calling API
    // e.g., sanitize inputs, additional validations, etc.
    return authApi.login(credentials);
  }

  static async register(data: RegisterDto) {
    // Add any business logic here before calling API
    // e.g., additional password strength checks, email validation, etc.
    return authApi.register(data);
  }

  static async getProfile() {
    return authApi.getProfile();
  }

  static async changePassword(data: Omit<ChangePasswordDto, 'confirmPassword'>) {
    // Add any business logic here before calling API
    // e.g., additional password strength validation
    const passwordValidation = this.validatePasswordStrength(data.newPassword);
    if (!passwordValidation.valid) {
      throw new Error(passwordValidation.error);
    }

    return authApi.changePassword(data);
  }

  static async logout() {
    return authApi.logout();
  }

  // ==================== Business Logic Methods ====================

  /**
   * Validates password strength
   */
  static validatePasswordStrength(password: string): { valid: boolean; error?: string } {
    if (password.length < 6) {
      return {
        valid: false,
        error: 'La contraseña debe tener al menos 6 caracteres',
      };
    }

    // At least one number
    if (!/\d/.test(password)) {
      return {
        valid: false,
        error: 'La contraseña debe contener al menos un número',
      };
    }

    // At least one letter
    if (!/[a-zA-Z]/.test(password)) {
      return {
        valid: false,
        error: 'La contraseña debe contener al menos una letra',
      };
    }

    return { valid: true };
  }

  /**
   * Validates email format (additional to schema validation)
   */
  static validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  /**
   * Checks if token is expired
   * Assumes JWT format with standard exp claim
   */
  static isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const exp = payload.exp * 1000; // Convert to milliseconds
      return Date.now() >= exp;
    } catch {
      return true; // If we can't parse it, consider it expired
    }
  }

  /**
   * Extracts user ID from token
   */
  static getUserIdFromToken(token: string): string | null {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.sub || payload.userId || null;
    } catch {
      return null;
    }
  }

  /**
   * Sanitizes user name for display
   */
  static sanitizeUserName(name: string): string {
    return name.trim().replace(/\s+/g, ' ');
  }

  /**
   * Generates initials from user name
   */
  static getUserInitials(name: string): string {
    const parts = name.trim().split(' ');
    if (parts.length === 1) {
      return parts[0].substring(0, 2).toUpperCase();
    }
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  /**
   * Checks if user has a specific role
   */
  static hasRole(user: any, role: string): boolean {
    return user?.role === role || user?.roles?.includes(role);
  }

  /**
   * Validates that passwords match
   */
  static passwordsMatch(password: string, confirmPassword: string): boolean {
    return password === confirmPassword;
  }

  // ==================== Session Storage Management ====================

  /**
   * Saves authentication data to session storage
   */
  static saveAuthToStorage(user: User, token: string): void {
    try {
      sessionStorage.setItem('user', JSON.stringify(user));
      sessionStorage.setItem('token', token);
    } catch (error) {
      console.error('Error saving auth to storage:', error);
    }
  }

  /**
   * Loads authentication data from session storage
   */
  static loadAuthFromStorage(): { user: User; token: string } | null {
    try {
      const userStr = sessionStorage.getItem('user');
      const token = sessionStorage.getItem('token');

      if (userStr && token) {
        const user = JSON.parse(userStr) as User;
        return { user, token };
      }
    } catch (error) {
      console.error('Error loading auth from storage:', error);
      this.clearAuthFromStorage();
    }
    return null;
  }

  /**
   * Clears authentication data from session storage
   */
  static clearAuthFromStorage(): void {
    try {
      sessionStorage.removeItem('user');
      sessionStorage.removeItem('token');
    } catch (error) {
      console.error('Error clearing auth from storage:', error);
    }
  }

  /**
   * Checks if there is valid auth data in storage
   */
  static hasAuthInStorage(): boolean {
    const userStr = sessionStorage.getItem('user');
    const token = sessionStorage.getItem('token');
    return !!(userStr && token);
  }
}

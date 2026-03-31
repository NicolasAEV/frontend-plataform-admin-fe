/**
 * Global Auth Hooks - Re-exports from Auth Feature
 *
 * This file re-exports auth hooks from the auth feature module
 * for backward compatibility and convenience across the app.
 *
 * Architecture Note:
 * - The canonical implementation lives in @/features/auth/hooks/useAuth.ts
 * - This re-export allows other features to import from @/hooks/useAuth
 * - Prefer importing directly from @/features/auth when possible
 */

export { useProfile, useLogin, useRegister, useChangePassword, useLogout } from '@/features/auth';

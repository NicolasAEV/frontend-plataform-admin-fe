/**
 * Auth Feature Index
 *
 * Main entry point for the auth feature module.
 * Exports all public-facing components, hooks, and pages.
 */

// Pages
export { LoginPage, RegisterPage, FacebookCallbackPage } from './pages';

// Containers (for direct usage if needed)
export { LoginContainer, RegisterContainer, FacebookCallbackContainer } from './containers';

// Hooks (for reuse in other features)
export { useProfile, useLogin, useRegister, useChangePassword, useLogout } from './hooks';

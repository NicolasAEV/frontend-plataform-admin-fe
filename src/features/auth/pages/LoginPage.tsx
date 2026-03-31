import { LoginContainer } from '../containers/LoginContainer';

/**
 * Login Page
 *
 * Route component that renders the login container.
 * Following the Container/Presentational pattern:
 * Page → Container (data logic) → Presentational (UI)
 */
export function LoginPage() {
  return <LoginContainer />;
}

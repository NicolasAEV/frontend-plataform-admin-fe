import { RegisterContainer } from '../containers/RegisterContainer';

/**
 * Register Page
 *
 * Route component that renders the register container.
 * Following the Container/Presentational pattern:
 * Page → Container (data logic) → Presentational (UI)
 */
export function RegisterPage() {
  return <RegisterContainer />;
}

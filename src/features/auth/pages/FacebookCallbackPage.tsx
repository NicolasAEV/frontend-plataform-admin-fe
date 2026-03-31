import { FacebookCallbackContainer } from '../containers/FacebookCallbackContainer';

/**
 * Facebook Callback Page
 *
 * Route component that handles Facebook OAuth callback.
 * Following the Container/Presentational pattern:
 * Page → Container (data logic) → Presentational (UI)
 */
export function FacebookCallbackPage() {
  return <FacebookCallbackContainer />;
}

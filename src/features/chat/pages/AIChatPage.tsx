import { AIChatContainer } from '../containers/AIChatContainer';

/**
 * AI Chat Page
 *
 * Route component that renders the AI chat container.
 * Following the Container/Presentational pattern:
 * Page → Container (data logic) → Presentational (UI)
 */
export function AIChatPage() {
  return <AIChatContainer />;
}

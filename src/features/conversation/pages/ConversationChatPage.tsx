import { ConversationChatContainer } from '../containers/ConversationChatContainer';

/**
 * Conversation Chat Page
 *
 * Route component that renders the conversation chat container.
 * Following the Container/Presentational pattern:
 * Page -> Container (data logic) -> Presentational (UI)
 */
export function ConversationChatPage() {
  return <ConversationChatContainer />;
}

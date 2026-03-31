import { apiClient } from '@/lib/api-client';
import type {
  Conversation,
  ConversationTopic,
  ConversationContext,
  SendMessageResponse,
  ConversationListResponse,
} from '@/types/conversation.types';

// API functions - HTTP only, no transformations
export const conversationApi = {
  // Send a message and get AI response
  sendMessage: async (
    conversationId: string,
    content: string,
    context?: ConversationContext
  ): Promise<SendMessageResponse> => {
    const response = await apiClient.post<SendMessageResponse>(
      `/conversation/${conversationId}/message`,
      { content, context }
    );
    return response.data;
  },

  // Create a new conversation
  createConversation: async (
    topic: ConversationTopic,
    initialMessage?: string
  ): Promise<{ conversation: Conversation }> => {
    const response = await apiClient.post<{ conversation: Conversation }>(
      '/conversation',
      { topic, initialMessage }
    );
    return response.data;
  },

  // Get conversation by ID with messages
  getConversation: async (conversationId: string): Promise<Conversation> => {
    const response = await apiClient.get<Conversation>(
      `/conversation/${conversationId}`
    );
    return response.data;
  },

  // Get all conversations for the user
  getConversations: async (
    page = 1,
    limit = 20
  ): Promise<ConversationListResponse> => {
    const response = await apiClient.get<ConversationListResponse>(
      '/conversation',
      { params: { page, limit } }
    );
    return response.data;
  },

  // Delete a conversation
  deleteConversation: async (conversationId: string): Promise<void> => {
    await apiClient.delete(`/conversation/${conversationId}`);
  },
};

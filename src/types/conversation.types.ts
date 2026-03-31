// Conversation topic types
export type ConversationTopic = 'rutinas' | 'clientes' | 'nutricion' | 'general';

// Message role types
export type MessageRole = 'user' | 'assistant' | 'system';

// Message status for UI feedback
export type MessageStatus = 'sending' | 'sent' | 'error';

// Individual chat message
export interface ChatMessage {
  id: string;
  conversationId: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  status?: MessageStatus;
  metadata?: {
    topic?: ConversationTopic;
    relatedEntityId?: string;
    relatedEntityType?: 'client' | 'routine' | 'nutrition';
  };
}

// Conversation session
export interface Conversation {
  id: string;
  title: string;
  topic: ConversationTopic;
  messages: ChatMessage[];
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
}

// Context data for AI awareness
export interface ConversationContext {
  currentClientId?: string;
  currentRoutineId?: string;
  currentNutritionPlanId?: string;
  currentPage?: string;
}

// API Request/Response types
export interface SendMessageRequest {
  content: string;
  context?: ConversationContext;
}

export interface CreateConversationRequest {
  topic: ConversationTopic;
  initialMessage?: string;
}

export interface SendMessageResponse {
  message: ChatMessage;
  conversation: Conversation;
}

export interface ConversationListResponse {
  conversations: Conversation[];
  total: number;
}

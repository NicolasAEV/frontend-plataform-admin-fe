import { conversationApi } from '@/api/conversation/conversation.api';
import type {
  ChatMessage,
  Conversation,
  ConversationTopic,
  ConversationContext,
  MessageRole,
} from '@/types/conversation.types';

/**
 * Conversation Service - Business Logic Layer
 *
 * Responsibilities:
 * - Transform API responses (snake_case to camelCase)
 * - Validate messages and conversations
 * - Build context from current application state
 * - Format messages for display
 */
export class ConversationService {
  // ==================== Conversation Operations ====================

  static async sendMessage(
    conversationId: string,
    content: string,
    context?: ConversationContext
  ): Promise<{ message: ChatMessage; conversation: Conversation }> {
    const validation = this.validateMessage(content);
    if (!validation.valid) {
      throw new Error(validation.error);
    }

    const response = await conversationApi.sendMessage(
      conversationId,
      content,
      context
    );

    return {
      message: this.transformMessage(response.message),
      conversation: this.transformConversation(response.conversation),
    };
  }

  static async createConversation(
    topic: ConversationTopic,
    initialMessage?: string
  ): Promise<Conversation> {
    const response = await conversationApi.createConversation(
      topic,
      initialMessage
    );
    return this.transformConversation(response.conversation);
  }

  static async getConversation(conversationId: string): Promise<Conversation> {
    const response = await conversationApi.getConversation(conversationId);
    return this.transformConversation(response);
  }

  static async getConversations(
    page = 1,
    limit = 20
  ): Promise<{ conversations: Conversation[]; total: number }> {
    const response = await conversationApi.getConversations(page, limit);
    return {
      conversations: response.conversations.map((c) =>
        this.transformConversation(c)
      ),
      total: response.total,
    };
  }

  static async deleteConversation(conversationId: string): Promise<void> {
    await conversationApi.deleteConversation(conversationId);
  }

  // ==================== Transformations ====================

  private static transformConversation(apiConversation: any): Conversation {
    return {
      id: apiConversation.id,
      title: apiConversation.title,
      topic: apiConversation.topic,
      messages:
        apiConversation.messages?.map((m: any) => this.transformMessage(m)) ||
        [],
      createdAt: apiConversation.created_at || apiConversation.createdAt,
      updatedAt: apiConversation.updated_at || apiConversation.updatedAt,
      isActive: apiConversation.is_active ?? apiConversation.isActive ?? true,
    };
  }

  private static transformMessage(apiMessage: any): ChatMessage {
    return {
      id: apiMessage.id,
      conversationId:
        apiMessage.conversation_id || apiMessage.conversationId,
      role: apiMessage.role as MessageRole,
      content: apiMessage.content,
      timestamp:
        apiMessage.timestamp ||
        apiMessage.created_at ||
        apiMessage.createdAt,
      status: 'sent',
      metadata: apiMessage.metadata,
    };
  }

  // ==================== Validation ====================

  static validateMessage(content: string): { valid: boolean; error?: string } {
    if (!content || content.trim().length === 0) {
      return { valid: false, error: 'El mensaje no puede estar vacio' };
    }

    if (content.length > 4000) {
      return {
        valid: false,
        error: 'El mensaje no puede exceder 4000 caracteres',
      };
    }

    return { valid: true };
  }

  // ==================== Context Building ====================

  static buildContext(
    currentPage: string,
    clientId?: string,
    routineId?: string,
    nutritionPlanId?: string
  ): ConversationContext {
    return {
      currentPage,
      currentClientId: clientId,
      currentRoutineId: routineId,
      currentNutritionPlanId: nutritionPlanId,
    };
  }

  // ==================== Topic Helpers ====================

  static getTopicLabel(topic: ConversationTopic): string {
    const labels: Record<ConversationTopic, string> = {
      rutinas: 'Rutinas de Entrenamiento',
      clientes: 'Gestion de Clientes',
      nutricion: 'Planes Nutricionales',
      general: 'Asistente General',
    };
    return labels[topic];
  }

  static getTopicIcon(topic: ConversationTopic): string {
    const icons: Record<ConversationTopic, string> = {
      rutinas: 'Dumbbell',
      clientes: 'Users',
      nutricion: 'UtensilsCrossed',
      general: 'MessageCircle',
    };
    return icons[topic];
  }

  // ==================== Message Formatting ====================

  static formatTimestamp(timestamp: string): string {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Ahora';
    if (diffMins < 60) return `Hace ${diffMins} min`;
    if (diffHours < 24) return `Hace ${diffHours}h`;
    if (diffDays < 7) return `Hace ${diffDays}d`;

    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
    });
  }

  // ==================== Optimistic Updates ====================

  static createOptimisticMessage(
    conversationId: string,
    content: string
  ): ChatMessage {
    return {
      id: `temp-${Date.now()}`,
      conversationId,
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
      status: 'sending',
    };
  }
}

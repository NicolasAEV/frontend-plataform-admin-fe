import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ConversationService } from '@/services/conversation/conversation.service';
import type {
  ConversationTopic,
  ConversationContext,
  Conversation,
} from '@/types/conversation.types';

/**
 * Conversation Hooks - React Query Integration Layer
 */

// Query keys
export const conversationKeys = {
  all: ['conversations'] as const,
  lists: () => [...conversationKeys.all, 'list'] as const,
  list: (page: number, limit: number) =>
    [...conversationKeys.lists(), { page, limit }] as const,
  details: () => [...conversationKeys.all, 'detail'] as const,
  detail: (id: string) => [...conversationKeys.details(), id] as const,
};

// Get all conversations
export function useConversations(page = 1, limit = 20) {
  return useQuery({
    queryKey: conversationKeys.list(page, limit),
    queryFn: () => ConversationService.getConversations(page, limit),
  });
}

// Get single conversation with messages
export function useConversation(conversationId: string | null) {
  return useQuery({
    queryKey: conversationKeys.detail(conversationId || ''),
    queryFn: () => ConversationService.getConversation(conversationId!),
    enabled: !!conversationId,
  });
}

// Create new conversation
export function useCreateConversation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      topic,
      initialMessage,
    }: {
      topic: ConversationTopic;
      initialMessage?: string;
    }) => ConversationService.createConversation(topic, initialMessage),
    onSuccess: (newConversation) => {
      queryClient.invalidateQueries({ queryKey: conversationKeys.lists() });
      // Add the new conversation to cache
      queryClient.setQueryData(
        conversationKeys.detail(newConversation.id),
        newConversation
      );
    },
  });
}

// Send message mutation
export function useSendMessage() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      conversationId,
      content,
      context,
    }: {
      conversationId: string;
      content: string;
      context?: ConversationContext;
    }) => ConversationService.sendMessage(conversationId, content, context),

    // Optimistic update
    onMutate: async ({ conversationId, content }) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({
        queryKey: conversationKeys.detail(conversationId),
      });

      // Get current conversation
      const previousConversation = queryClient.getQueryData<Conversation>(
        conversationKeys.detail(conversationId)
      );

      // Create optimistic message
      const optimisticMessage = ConversationService.createOptimisticMessage(
        conversationId,
        content
      );

      // Optimistically update the conversation
      if (previousConversation) {
        queryClient.setQueryData<Conversation>(
          conversationKeys.detail(conversationId),
          {
            ...previousConversation,
            messages: [...previousConversation.messages, optimisticMessage],
          }
        );
      }

      return { previousConversation, optimisticMessage };
    },

    onSuccess: ({ conversation }, { conversationId }) => {
      // Update with real response
      queryClient.setQueryData(
        conversationKeys.detail(conversationId),
        conversation
      );
    },

    onError: (_error, { conversationId }, context) => {
      // Rollback on error
      if (context?.previousConversation) {
        queryClient.setQueryData(
          conversationKeys.detail(conversationId),
          context.previousConversation
        );
      }
    },
  });
}

// Delete conversation
export function useDeleteConversation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (conversationId: string) =>
      ConversationService.deleteConversation(conversationId),
    onSuccess: (_data, conversationId) => {
      queryClient.invalidateQueries({ queryKey: conversationKeys.lists() });
      queryClient.removeQueries({
        queryKey: conversationKeys.detail(conversationId),
      });
    },
  });
}

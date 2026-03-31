import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ConversationTopic } from '@/types/conversation.types';

/**
 * Conversation Store - Global UI State
 *
 * This store manages UI-related state that needs to persist
 * across navigation and component unmounts.
 *
 * NOTE: Actual conversation data is managed by React Query.
 * This store only handles UI state like widget open/minimized.
 */

interface ConversationUIState {
  // Widget state
  isWidgetOpen: boolean;
  isWidgetMinimized: boolean;

  // Active conversation (ID only - data from React Query)
  activeConversationId: string | null;

  // Selected topic for new conversations
  selectedTopic: ConversationTopic;

  // Actions
  openWidget: () => void;
  closeWidget: () => void;
  minimizeWidget: () => void;
  maximizeWidget: () => void;
  toggleWidget: () => void;
  setActiveConversation: (id: string | null) => void;
  setSelectedTopic: (topic: ConversationTopic) => void;
}

export const useConversationStore = create<ConversationUIState>()(
  persist(
    (set) => ({
      // Initial state
      isWidgetOpen: false,
      isWidgetMinimized: false,
      activeConversationId: null,
      selectedTopic: 'general',

      // Actions
      openWidget: () => set({ isWidgetOpen: true, isWidgetMinimized: false }),
      closeWidget: () => set({ isWidgetOpen: false }),
      minimizeWidget: () => set({ isWidgetMinimized: true }),
      maximizeWidget: () => set({ isWidgetMinimized: false }),
      toggleWidget: () =>
        set((state) => ({
          isWidgetOpen: !state.isWidgetOpen,
          isWidgetMinimized: false,
        })),
      setActiveConversation: (id) => set({ activeConversationId: id }),
      setSelectedTopic: (topic) => set({ selectedTopic: topic }),
    }),
    {
      name: 'conversation-ui-state',
      partialize: (state) => ({
        // Only persist these fields
        activeConversationId: state.activeConversationId,
        selectedTopic: state.selectedTopic,
      }),
    }
  )
);

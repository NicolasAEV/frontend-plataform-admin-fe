import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  useConversation,
  useSendMessage,
  useCreateConversation,
} from '../hooks/useConversation';
import { useConversationStore } from '@/store/conversation.store';
import { ConversationService } from '@/services/conversation/conversation.service';
import {
  FloatingChatButton,
  ChatHistory,
  ChatInput,
  TopicSelector,
} from '../components';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Minimize2, Maximize2, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ChatMessage } from '@/types/conversation.types';

/**
 * Floating Chat Widget Container - Smart Component
 *
 * Renders the floating chat button and expandable chat widget
 * that persists across all protected pages.
 */
export function FloatingChatWidgetContainer() {
  const location = useLocation();

  // Local state for pending message (shown while creating conversation)
  const [pendingMessage, setPendingMessage] = useState<ChatMessage | null>(null);

  // Store state
  const {
    isWidgetOpen,
    isWidgetMinimized,
    activeConversationId,
    selectedTopic,
    closeWidget,
    minimizeWidget,
    maximizeWidget,
    toggleWidget,
    setActiveConversation,
    setSelectedTopic,
  } = useConversationStore();

  // Queries and mutations
  const { data: activeConversation, isLoading: isLoadingConversation } =
    useConversation(activeConversationId);
  const sendMessageMutation = useSendMessage();
  const createConversationMutation = useCreateConversation();

  // Build context from current location
  const buildCurrentContext = () => {
    // Extract IDs from URL if present
    const clientMatch = location.pathname.match(/\/clients\/([^/]+)/);
    const routineMatch = location.pathname.match(/\/routines\/([^/]+)/);
    const nutritionMatch = location.pathname.match(/\/nutrition\/([^/]+)/);

    return ConversationService.buildContext(
      location.pathname,
      clientMatch?.[1],
      routineMatch?.[1],
      nutritionMatch?.[1]
    );
  };

  // Handle sending a message
  const handleSendMessage = (content: string) => {
    if (!activeConversationId) {
      // Create optimistic message for immediate display
      const optimisticMessage = ConversationService.createOptimisticMessage(
        'pending',
        content
      );
      setPendingMessage(optimisticMessage);

      // Create new conversation first
      createConversationMutation.mutate(
        { topic: selectedTopic, initialMessage: content },
        {
          onSuccess: (newConversation) => {
            setPendingMessage(null);
            setActiveConversation(newConversation.id);
          },
          onError: () => {
            setPendingMessage(null);
          },
        }
      );
    } else {
      sendMessageMutation.mutate({
        conversationId: activeConversationId,
        content,
        context: buildCurrentContext(),
      });
    }
  };

  // Don't render on conversation page (avoid duplicate)
  if (location.pathname.includes('/app/conversation')) {
    return null;
  }

  return (
    <>
      {/* Floating Button */}
      <FloatingChatButton isOpen={isWidgetOpen} onClick={toggleWidget} />

      {/* Chat Widget */}
      {isWidgetOpen && (
        <Card
          className={cn(
            'fixed bottom-24 right-6 z-50 bg-slate-800/95 backdrop-blur-xl rounded-2xl shadow-2xl transition-all duration-300',
            isWidgetMinimized ? 'w-80 h-14' : 'w-96 h-[500px]'
          )}
        >
          {/* Widget Header */}
          <CardHeader className="flex flex-row items-center justify-between p-3">
            <CardTitle className="text-white text-sm font-medium">
              Asistente IA
            </CardTitle>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-slate-400 hover:text-white"
                onClick={isWidgetMinimized ? maximizeWidget : minimizeWidget}
              >
                {isWidgetMinimized ? (
                  <Maximize2 className="h-4 w-4" />
                ) : (
                  <Minimize2 className="h-4 w-4" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-slate-400 hover:text-white"
                onClick={closeWidget}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>

          {/* Widget Content (hidden when minimized) */}
          {!isWidgetMinimized && (
            <div className="flex flex-col h-[calc(100%-56px)]">
              {/* Topic Selector (for new conversations) */}
              {!activeConversationId && (
                <TopicSelector
                  selectedTopic={selectedTopic}
                  onTopicChange={setSelectedTopic}
                />
              )}

              {/* Chat History */}
              <div className="flex-1 min-h-0 overflow-y-auto">
                {isLoadingConversation ? (
                  <div className="flex items-center justify-center h-full">
                    <Loader2 className="h-6 w-6 animate-spin text-orange-400" />
                  </div>
                ) : (
                  <ChatHistory
                    messages={[
                      ...(activeConversation?.messages || []),
                      ...(pendingMessage ? [pendingMessage] : []),
                    ]}
                    isTyping={
                      sendMessageMutation.isPending ||
                      createConversationMutation.isPending
                    }
                  />
                )}
              </div>

              {/* Chat Input */}
              <ChatInput
                onSend={handleSendMessage}
                isLoading={
                  sendMessageMutation.isPending ||
                  createConversationMutation.isPending
                }
                placeholder="Escribe tu mensaje..."
              />
            </div>
          )}
        </Card>
      )}
    </>
  );
}

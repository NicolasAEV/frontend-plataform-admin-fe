import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  useConversation,
  useConversations,
  useSendMessage,
  useCreateConversation,
  useDeleteConversation,
} from '../hooks/useConversation';
import { useConversationStore } from '@/store/conversation.store';
import { ConversationService } from '@/services/conversation/conversation.service';
import {
  ChatHistory,
  ChatInput,
  TopicSelector,
  ConversationList,
} from '../components';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, MessageCircle } from 'lucide-react';
import type { ChatMessage } from '@/types/conversation.types';

/**
 * Conversation Chat Container - Smart Component (Full Page)
 *
 * Responsibilities:
 * - Manage conversation selection and creation
 * - Handle message sending via hooks
 * - Build context from current page/route
 * - Orchestrate conversation list and chat views
 */
export function ConversationChatContainer() {
  const location = useLocation();

  // Local state for pending message (shown while creating conversation)
  const [pendingMessage, setPendingMessage] = useState<ChatMessage | null>(null);

  // Store state
  const {
    activeConversationId,
    selectedTopic,
    setActiveConversation,
    setSelectedTopic,
  } = useConversationStore();

  // Queries and mutations
  const { data: conversationsData, isLoading: isLoadingList } =
    useConversations();
  const { data: activeConversation, isLoading: isLoadingConversation } =
    useConversation(activeConversationId);
  const sendMessageMutation = useSendMessage();
  const createConversationMutation = useCreateConversation();
  const deleteConversationMutation = useDeleteConversation();

  // Build context from current location
  const buildCurrentContext = () => {
    return ConversationService.buildContext(location.pathname);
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

  // Handle new conversation
  const handleNewConversation = () => {
    setActiveConversation(null);
  };

  // Handle conversation selection
  const handleSelectConversation = (conversationId: string) => {
    setActiveConversation(conversationId);
  };

  // Handle conversation deletion
  const handleDeleteConversation = (conversationId: string) => {
    deleteConversationMutation.mutate(conversationId, {
      onSuccess: () => {
        if (activeConversationId === conversationId) {
          setActiveConversation(null);
        }
      },
    });
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-3">
            <MessageCircle className="h-8 w-8 text-orange-400" />
            Chat con IA
          </h1>
          <p className="text-slate-300 mt-2">
            Conversa con el asistente IA sobre rutinas, nutricion y clientes
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Conversation List - Sidebar */}
          <Card className="lg:col-span-1 bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl h-[600px]">
            <CardHeader className="pb-0">
              <CardTitle className="text-white text-lg">
                Conversaciones
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 h-[calc(100%-60px)]">
              {isLoadingList ? (
                <div className="flex items-center justify-center h-full">
                  <Loader2 className="h-8 w-8 animate-spin text-orange-400" />
                </div>
              ) : (
                <ConversationList
                  conversations={conversationsData?.conversations || []}
                  activeConversationId={activeConversationId}
                  onSelect={handleSelectConversation}
                  onDelete={handleDeleteConversation}
                  onNewConversation={handleNewConversation}
                  isDeleting={deleteConversationMutation.isPending}
                />
              )}
            </CardContent>
          </Card>

          {/* Chat Area */}
          <Card className="lg:col-span-3 bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl h-[600px] flex flex-col">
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
                  <Loader2 className="h-8 w-8 animate-spin text-orange-400" />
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
              placeholder={
                activeConversationId
                  ? 'Escribe tu mensaje...'
                  : `Inicia una conversacion sobre ${ConversationService.getTopicLabel(selectedTopic).toLowerCase()}...`
              }
            />
          </Card>
        </div>
      </div>
    </section>
  );
}

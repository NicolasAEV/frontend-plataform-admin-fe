import type { Conversation } from '@/types/conversation.types';
import { ConversationService } from '@/services/conversation/conversation.service';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { MessageCircle, Trash2, Plus } from 'lucide-react';

interface ConversationListProps {
  conversations: Conversation[];
  activeConversationId: string | null;
  onSelect: (conversationId: string) => void;
  onDelete: (conversationId: string) => void;
  onNewConversation: () => void;
  isDeleting: boolean;
}

export function ConversationList({
  conversations,
  activeConversationId,
  onSelect,
  onDelete,
  onNewConversation,
  isDeleting,
}: Readonly<ConversationListProps>) {
  return (
    <div className="flex flex-col h-full">
      <div className="p-3">
        <Button
          onClick={onNewConversation}
          className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
          size="sm"
        >
          <Plus className="h-4 w-4 mr-2" />
          Nueva conversacion
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto">
        {conversations.map((conversation) => (
          <div
            key={conversation.id}
            className={cn(
              'flex items-center justify-between p-3 cursor-pointer hover:bg-slate-700/30 transition-colors',
              activeConversationId === conversation.id && 'bg-slate-700/50'
            )}
            onClick={() => onSelect(conversation.id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                onSelect(conversation.id);
              }
            }}
            role="button"
            tabIndex={0}
          >
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <MessageCircle className="h-4 w-4 text-orange-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-sm text-white truncate">
                  {conversation.title}
                </p>
                <p className="text-xs text-slate-400">
                  {ConversationService.formatTimestamp(conversation.updatedAt)}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-slate-400 hover:text-red-400 shrink-0"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(conversation.id);
              }}
              disabled={isDeleting}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}

        {conversations.length === 0 && (
          <div className="flex flex-col items-center justify-center h-32 text-slate-400">
            <MessageCircle className="h-8 w-8 mb-2 opacity-50" />
            <p className="text-sm">No hay conversaciones</p>
          </div>
        )}
      </div>
    </div>
  );
}

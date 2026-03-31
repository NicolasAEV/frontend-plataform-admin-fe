import { cn } from '@/lib/utils';
import type { ChatMessage } from '@/types/conversation.types';
import { ConversationService } from '@/services/conversation/conversation.service';
import { Loader2, AlertCircle } from 'lucide-react';

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: Readonly<MessageBubbleProps>) {
  const isUser = message.role === 'user';
  const isError = message.status === 'error';
  const isSending = message.status === 'sending';

  return (
    <div
      className={cn(
        'flex w-full mb-4',
        isUser ? 'justify-end' : 'justify-start'
      )}
    >
      <div
        className={cn(
          'max-w-[80%] rounded-2xl px-4 py-3',
          isUser
            ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white'
            : 'bg-slate-700/70 text-slate-100',
          isError && 'border border-red-500/50'
        )}
      >
        <p className="text-sm whitespace-pre-wrap">{message.content}</p>

        <div
          className={cn(
            'flex items-center gap-2 mt-1',
            isUser ? 'justify-end' : 'justify-start'
          )}
        >
          {isSending && (
            <Loader2 className="h-3 w-3 animate-spin text-slate-300" />
          )}
          {isError && <AlertCircle className="h-3 w-3 text-red-400" />}
          <span className={cn('text-xs', isUser ? 'text-orange-200' : 'text-slate-400')}>
            {ConversationService.formatTimestamp(message.timestamp)}
          </span>
        </div>
      </div>
    </div>
  );
}

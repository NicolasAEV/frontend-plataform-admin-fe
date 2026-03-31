import { useEffect, useRef } from 'react';
import type { ChatMessage } from '@/types/conversation.types';
import { MessageBubble } from './MessageBubble';
import { Loader2, MessageCircle } from 'lucide-react';

interface ChatHistoryProps {
  messages: ChatMessage[];
  isTyping: boolean;
}

export function ChatHistory({
  messages,
  isTyping,
}: Readonly<ChatHistoryProps>) {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-2">
      {messages.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full text-slate-400">
          <MessageCircle className="h-12 w-12 mb-3 opacity-50" />
          <p className="text-sm font-medium">Inicia una conversacion</p>
          <p className="text-xs mt-1 text-center">
            Pregunta sobre rutinas, nutricion o clientes
          </p>
        </div>
      ) : (
        <>
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}

          {isTyping && (
            <div className="flex justify-start mb-4">
              <div className="bg-slate-700/70 rounded-2xl px-4 py-3">
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-orange-400" />
                  <span className="text-sm text-slate-300">Escribiendo...</span>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

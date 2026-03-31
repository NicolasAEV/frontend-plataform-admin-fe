import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';

const SOCKET_BASE_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000';
const SOCKET_NAMESPACE = '/chat';

interface ClientChatMessage {
  id: string;
  sender: 'client' | 'coach';
  content: string;
  isRead: boolean;
  readAt: string | null;
  createdAt: string;
}

interface MessagesReadData {
  coachId?: string;
  clientId?: string;
}

interface UseSocketOptions {
  onNewMessage?: (message: ClientChatMessage) => void;
  onMessagesRead?: (data: MessagesReadData) => void;
  onTyping?: (data: { clientId?: string; coachId?: string; isTyping: boolean }) => void;
  onMessageSent?: (message: ClientChatMessage) => void;
}

export const useSocket = (options: UseSocketOptions = {}) => {
  const socketRef = useRef<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  useEffect(() => {
    const token = sessionStorage.getItem('token');

    if (!token) {
      return;
    }

    const socket = io(`${SOCKET_BASE_URL}${SOCKET_NAMESPACE}`, {
      auth: {
        token,
      },
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 10,
    });

    socket.on('connect', () => {
      setIsConnected(true);
      setIsConnecting(false);
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    socket.on('connect_error', () => {
      setIsConnecting(false);
    });

    if (options.onNewMessage) {
      socket.on('newMessage', options.onNewMessage);
    }

    if (options.onMessagesRead) {
      socket.on('messagesRead', options.onMessagesRead);
    }

    if (options.onTyping) {
      socket.on('typing', options.onTyping);
    }

    if (options.onMessageSent) {
      socket.on('messageSent', options.onMessageSent);
    }

    socketRef.current = socket;

    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('connect_error');
      socket.off('newMessage');
      socket.off('messagesRead');
      socket.off('typing');
      socket.off('messageSent');
      socket.off('error');
      socket.disconnect();
    };
  }, [options.onNewMessage, options.onMessagesRead, options.onTyping, options.onMessageSent]);

  const sendMessage = (content: string, clientId?: string) => {
    if (!socketRef.current || !isConnected) {
      return;
    }
    socketRef.current.emit('sendMessage', { content, clientId });
  };

  const markAsRead = (clientId?: string) => {
    if (!socketRef.current || !isConnected) {
      return;
    }
    socketRef.current.emit('markAsRead', { clientId });
  };

  const sendTyping = (isTyping: boolean, clientId?: string) => {
    if (!socketRef.current || !isConnected) {
      return;
    }
    socketRef.current.emit('typing', { isTyping, clientId });
  };

  return {
    isConnected,
    isConnecting,
    sendMessage,
    markAsRead,
    sendTyping,
  };
};

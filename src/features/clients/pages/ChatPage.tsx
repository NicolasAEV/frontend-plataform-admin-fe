import { useState, useRef, useEffect, useCallback } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { MessageCircle, Search, Send, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { clientApi } from '@/api/clients/client.api';
import { cn } from '@/lib/utils';
import { useSocket } from '@/hooks/useSocket';

interface ChatMessage {
  id: string;
  sender: 'client' | 'coach';
  content: string;
  isRead: boolean;
  readAt: string | null;
  createdAt: string;
}

export function ChatPage() {
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [typingUsers, setTypingUsers] = useState<Set<string>>(new Set());
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // WebSocket connection with event handlers
  const { isConnected, sendMessage: sendSocketMessage, markAsRead: markSocketAsRead, sendTyping } = useSocket({
    onNewMessage: useCallback((newMessage: ChatMessage) => {
      // Actualizar cache de mensajes si es del cliente seleccionado
      if (newMessage.sender === 'client' || selectedClientId) {
        const clientId = newMessage.sender === 'client' 
          ? (newMessage as ChatMessage & { clientId?: string }).clientId 
          : selectedClientId;
        
        queryClient.setQueryData(['chat', 'messages', clientId], (old: ChatMessage[] = []) => {
          // Evitar duplicados
          if (old.some(msg => msg.id === newMessage.id)) {
            return old;
          }
          return [...old, newMessage];
        });
      }
      
      // Actualizar contadores de no leídos
      queryClient.invalidateQueries({ queryKey: ['chat', 'unread'] });
    }, [selectedClientId, queryClient]),

    onMessagesRead: useCallback((data: { clientId?: string }) => {
      if (data.clientId === selectedClientId) {
        queryClient.invalidateQueries({ queryKey: ['chat', 'messages', selectedClientId] });
        queryClient.invalidateQueries({ queryKey: ['chat', 'unread'] });
      }
    }, [selectedClientId, queryClient]),

    onTyping: useCallback((data: { clientId?: string; isTyping: boolean }) => {
      if (data.clientId) {
        setTypingUsers(prev => {
          const newSet = new Set(prev);
          if (data.isTyping) {
            newSet.add(data.clientId!);
          } else {
            newSet.delete(data.clientId!);
          }
          return newSet;
        });
      }
    }, []),

    onMessageSent: useCallback(() => {
      // El mensaje ya se agregará con onNewMessage o invalidateQueries
      queryClient.invalidateQueries({ queryKey: ['chat', 'messages', selectedClientId] });
    }, [selectedClientId, queryClient]),
  });

  // Get all clients
  const { data: clientsResponse, isLoading: loadingClients, error: clientsError } = useQuery({
    queryKey: ['clients', 1, 100],
    queryFn: () => clientApi.getClients(1, 100),
  });

  // Get clients with unread messages (sin polling, se actualiza por WebSocket)
  const { data: unreadClients = [] } = useQuery({
    queryKey: ['chat', 'unread'],
    queryFn: () => clientApi.getClientsWithUnreadMessages(),
  });

  // Get messages for selected client (sin polling, se actualiza por WebSocket)
  const { data: messages = [], isLoading: loadingMessages } = useQuery({
    queryKey: ['chat', 'messages', selectedClientId],
    queryFn: () => clientApi.getChatMessages(selectedClientId!, 100),
    enabled: !!selectedClientId,
  });

  // Mutations removed - WebSocket only

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (selectedClientId && isConnected) {
      markSocketAsRead(selectedClientId);
    }
  }, [selectedClientId, isConnected, markSocketAsRead]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !selectedClientId) return;
    
    if (!isConnected) {
      console.error('WebSocket no conectado. No se puede enviar el mensaje.');
      return;
    }
    
    // Enviar por WebSocket
    sendSocketMessage(message, selectedClientId);
    setMessage('');
  };

  const handleTyping = (value: string) => {
    setMessage(value);
    
    if (!selectedClientId || !isConnected) return;
    
    // Limpiar timeout anterior
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    
    // Notificar que está escribiendo
    if (value.trim()) {
      sendTyping(true, selectedClientId);
      
      // Después de 2 segundos de inactividad, notificar que dejó de escribir
      typingTimeoutRef.current = setTimeout(() => {
        sendTyping(false, selectedClientId);
      }, 2000);
    } else {
      sendTyping(false, selectedClientId);
    }
  };

  const clients = clientsResponse?.data || [];
  const filteredClients = clients.filter((client) =>
    `${client.firstName} ${client.lastName}`.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedClient = clients.find((c) => c.id === selectedClientId);
  const unreadCount = (clientId: string) => {
    const unread = unreadClients.find((u) => u.id === clientId);
    return unread?.unreadCount || 0;
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-2">
            <MessageCircle className="h-8 w-8 text-orange-500" />
            Chat con Clientes
          </h1>
          <p className="text-slate-300 mt-1">Comunícate con tus clientes en tiempo real</p>
        </div>

        <div className="grid grid-cols-12 gap-4 h-[calc(100vh-200px)]">
          {/* Lista de clientes */}
          <Card className="col-span-12 md:col-span-4 bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl border-0 flex flex-col">
            <div className="p-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Buscar cliente..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {loadingClients ? (
                <div className="text-center py-12 text-slate-400">
                  <Loader2 className="h-8 w-8 animate-spin mx-auto mb-2" />
                  <p>Cargando clientes...</p>
                </div>
              ) : clientsError ? (
                <div className="text-center py-12 text-red-400">
                  <p>Error al cargar clientes</p>
                </div>
              ) : filteredClients.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  <p>No hay clientes</p>
                </div>
              ) : (
                filteredClients.map((client) => {
                  const unread = unreadCount(client.id);
                  return (
                    <button
                      key={client.id}
                      onClick={() => setSelectedClientId(client.id)}
                      className={cn(
                        'w-full p-4 text-left hover:bg-slate-700/50 transition-colors',
                        selectedClientId === client.id && 'bg-slate-700/70'
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-white truncate">
                            {client.firstName} {client.lastName}
                          </p>
                          <p className="text-sm text-slate-400 truncate">{client.email}</p>
                        </div>
                        {unread > 0 && (
                          <Badge className="ml-2 bg-orange-500 text-white">
                            {unread}
                          </Badge>
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </Card>

          {/* Chat */}
          <Card className="col-span-12 md:col-span-8 bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl border-0 flex flex-col">
            {!selectedClient ? (
              <div className="flex-1 flex items-center justify-center text-center p-8">
                <div>
                  <MessageCircle className="h-16 w-16 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400 font-medium">Selecciona un cliente para ver el chat</p>
                  <p className="text-sm text-slate-500 mt-1">
                    Elige un cliente de la lista para comenzar a chatear
                  </p>
                </div>
              </div>
            ) : (
              <>
                {/* Header */}
                <div className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center text-white font-bold">
                      {selectedClient.firstName[0]}
                      {selectedClient.lastName[0]}
                    </div>
                    <div>
                      <p className="font-semibold text-white">
                        {selectedClient.firstName} {selectedClient.lastName}
                      </p>
                      <div className="flex items-center gap-2">
                        <p className="text-xs text-slate-400">{selectedClient.email}</p>
                        {!isConnected && (
                          <span className="text-xs text-yellow-500">● Sin conexión</span>
                        )}
                        {typingUsers.has(selectedClientId!) && (
                          <span className="text-xs text-lime-400 animate-pulse">escribiendo...</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4">
                  {loadingMessages ? (
                    <div className="flex items-center justify-center h-full">
                      <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
                    </div>
                  ) : messages.length === 0 ? (
                    <div className="flex items-center justify-center h-full text-center">
                      <div>
                        <MessageCircle className="h-12 w-12 text-slate-600 mx-auto mb-3" />
                        <p className="text-slate-400">No hay mensajes aún</p>
                        <p className="text-sm text-slate-500 mt-1">
                          Envía el primer mensaje para comenzar la conversación
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {messages.map((msg: ChatMessage) => (
                        <div
                          key={msg.id}
                          className={cn(
                            'flex',
                            msg.sender === 'coach' ? 'justify-end' : 'justify-start'
                          )}
                        >
                          <div
                            className={cn(
                              'max-w-[70%] rounded-lg px-4 py-2',
                              msg.sender === 'coach'
                                ? 'bg-gradient-to-br from-orange-500 to-orange-600 text-white'
                                : 'bg-slate-700 text-white'
                            )}
                          >
                            <p className="text-sm whitespace-pre-wrap break-words">{msg.content}</p>
                            <p
                              className={cn(
                                'text-xs mt-1',
                                msg.sender === 'coach' ? 'text-white/70' : 'text-slate-400'
                              )}
                            >
                              {new Date(msg.createdAt).toLocaleString('es-ES', {
                                day: '2-digit',
                                month: '2-digit',
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </p>
                          </div>
                        </div>
                      ))}
                      <div ref={messagesEndRef} />
                    </div>
                  )}
                </div>

                {/* Input */}
                <div className="p-4">
                  <form onSubmit={handleSubmit} className="flex gap-2">
                    <Input
                      type="text"
                      value={message}
                      onChange={(e) => handleTyping(e.target.value)}
                      placeholder="Escribe tu mensaje..."
                      disabled={!isConnected}
                      maxLength={2000}
                      className="bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400"
                    />
                    <Button
                      type="submit"
                      disabled={!message.trim() || !isConnected}
                      className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
                    >
                      {!isConnected ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Send className="h-4 w-4" />
                      )}
                    </Button>
                  </form>
                </div>
              </>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
}

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Search, Mail } from 'lucide-react';
import type { Client } from '@/types/models.types';

interface ClientSelectorItemProps {
  readonly client: Client;
  readonly isSelected: boolean;
  readonly onSelect: (clientId: string) => void;
}

function ClientSelectorItem({ client, isSelected, onSelect }: ClientSelectorItemProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(client.id)}
      className={`p-3 rounded-lg cursor-pointer transition-all text-left ${
        isSelected
          ? 'bg-purple-500/20 border-2 border-purple-500'
          : 'bg-slate-700/30 hover:bg-slate-700/50 border-2 border-transparent'
      }`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="font-semibold text-white">
            {client.firstName} {client.lastName}
          </p>
          <div className="flex items-center gap-2 mt-1">
            <Mail className="h-3 w-3 text-slate-400" />
            <p className="text-xs text-slate-400">{client.email}</p>
          </div>
        </div>
        {isSelected && <Badge className="bg-purple-500 text-white">Seleccionado</Badge>}
      </div>
    </button>
  );
}

interface ClientSelectorProps {
  readonly clients: Client[] | undefined;
  readonly isLoading: boolean;
  readonly searchTerm: string;
  readonly onSearchChange: (value: string) => void;
  readonly selectedClientId: string;
  readonly onClientSelect: (clientId: string) => void;
  readonly error?: string;
}

export function ClientSelector({
  clients,
  isLoading,
  searchTerm,
  onSearchChange,
  selectedClientId,
  onClientSelect,
  error,
}: ClientSelectorProps) {
  const hasClients = clients && clients.length > 0;

  return (
    <div className="space-y-4">
      <Label className="text-lg text-white">Seleccionar Cliente</Label>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
        <Input
          placeholder="Buscar clientes activos..."
          className="pl-10 bg-slate-700/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-purple-500/50"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {isLoading && <p className="text-sm text-slate-400">Cargando clientes...</p>}

      {!isLoading && hasClients && (
        <div className="grid gap-2 max-h-64 overflow-y-auto">
          {clients.map((client) => (
            <ClientSelectorItem
              key={client.id}
              client={client}
              isSelected={selectedClientId === client.id}
              onSelect={onClientSelect}
            />
          ))}
        </div>
      )}

      {!isLoading && !hasClients && (
        <p className="text-sm text-slate-400 text-center py-8">
          No se encontraron clientes activos
        </p>
      )}

      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}

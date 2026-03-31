import { Label } from '@/components/ui/label';
import { User, X } from 'lucide-react';
import { Client } from '@/types/models.types';
import { useClients } from '@/features/clients/hooks/useClients';
import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface ClientSelectorProps {
  selectedClient: Client | null;
  onClientSelect: (client: Client | null) => void;
}

export function ClientSelector({ selectedClient, onClientSelect }: ClientSelectorProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const { data } = useClients(1, 100);

  const filteredClients = data?.data.filter((client) =>
    client.isActive &&
    `${client.firstName} ${client.lastName}`.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  useEffect(() => {
    if (searchTerm && !selectedClient) {
      setShowDropdown(true);
    } else {
      setShowDropdown(false);
    }
  }, [searchTerm, selectedClient]);

  return (
    <div className="space-y-2">
      <Label htmlFor="client" className="text-slate-300 flex items-center gap-2">
        <User className="h-4 w-4 text-purple-400" />
        Cliente (Opcional)
      </Label>
      <p className="text-sm text-slate-400">
        Selecciona un cliente para generar un plan personalizado basado en sus objetivos y medidas
      </p>

      {selectedClient ? (
        <div className="flex items-center gap-2 p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
          <div className="flex-1">
            <p className="text-white font-medium">
              {selectedClient.firstName} {selectedClient.lastName}
            </p>
            <div className="text-sm text-slate-400 space-y-1 mt-1">
              {selectedClient.goals && (
                <p>Objetivos: {selectedClient.goals}</p>
              )}
              {selectedClient.weight && selectedClient.height && (
                <p>
                  {selectedClient.weight}kg • {selectedClient.height}cm
                </p>
              )}
            </div>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              onClientSelect(null);
              setSearchTerm('');
            }}
            className="text-slate-400 hover:text-white hover:bg-slate-700"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div className="relative">
          <Input
            id="client"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar cliente por nombre..."
            className="bg-slate-700/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-purple-500/50"
            onFocus={() => searchTerm && setShowDropdown(true)}
          />

          {showDropdown && filteredClients.length > 0 && (
            <div className="absolute z-10 w-full mt-2 bg-slate-800 border border-slate-700 rounded-lg shadow-2xl max-h-60 overflow-y-auto">
              {filteredClients.map((client) => (
                <button
                  key={client.id}
                  type="button"
                  onClick={() => {
                    onClientSelect(client);
                    setSearchTerm('');
                    setShowDropdown(false);
                  }}
                  className="w-full p-3 text-left hover:bg-slate-700 transition-colors border-b border-slate-700/50 last:border-0"
                >
                  <p className="text-white font-medium">
                    {client.firstName} {client.lastName}
                  </p>
                  <p className="text-sm text-slate-400">{client.email}</p>
                  {client.goals && (
                    <p className="text-xs text-slate-500 mt-1 truncate">
                      {client.goals}
                    </p>
                  )}
                </button>
              ))}
            </div>
          )}

          {showDropdown && filteredClients.length === 0 && searchTerm && (
            <div className="absolute z-10 w-full mt-2 bg-slate-800 border border-slate-700 rounded-lg shadow-2xl p-4 text-center text-slate-400">
              No se encontraron clientes activos
            </div>
          )}
        </div>
      )}
    </div>
  );
}

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Client } from '@/types/models.types';

/**
 * Recent Clients - Presentational Component
 *
 * Responsibilities:
 * - Render list of recent clients
 * - Display loading and empty states
 * - Show client info (name, email, status)
 *
 * Does NOT handle:
 * - Data fetching
 * - Client filtering/sorting
 * - Navigation logic (uses Link component)
 */

interface RecentClientsProps {
  clients: Client[];
  isLoading: boolean;
}

export function RecentClients({ clients, isLoading }: RecentClientsProps) {
  let clientsContent: React.ReactNode = null;

  if (isLoading) {
    clientsContent = <p className="text-sm text-slate-400">Cargando...</p>;
  } else if (!clients || clients.length === 0) {
    clientsContent = <p className="text-sm text-slate-400">No hay clientes aún</p>;
  } else {
    clientsContent = (
      <div className="space-y-3">
        {clients.map((client, index, array) => (
          <Link
            key={client.id}
            to={`/app/clients/${client.id}`}
            className="flex items-center justify-between p-3 bg-slate-700/30 rounded-xl hover:bg-slate-700/50 transition-all duration-300 relative group"
          >
            {/* Glassmorphism bottom divider (except last item) */}
            {index < array.length - 1 && (
              <div className="absolute bottom-0 left-3 right-3 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
            )}
            <div>
              <p className="text-sm font-medium text-white group-hover:text-orange-400 transition-colors">
                {client.firstName} {client.lastName}
              </p>
              <p className="text-xs text-slate-400">{client.email}</p>
            </div>
            <div
              className={`text-xs px-3 py-1 rounded-full font-medium ${
                client.isActive
                  ? 'bg-linear-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30'
                  : 'bg-slate-700 text-slate-300'
              }`}
            >
              {client.isActive ? 'Activo' : 'Inactivo'}
            </div>
          </Link>
        ))}
      </div>
    );
  }

  return (
    <Card>
      <CardHeader className="relative pb-6">
        {/* Glassmorphism bottom divider */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
        <CardTitle>Clientes Recientes</CardTitle>
        <CardDescription>Tus últimos clientes añadidos</CardDescription>
      </CardHeader>
      <CardContent>{clientsContent}</CardContent>
    </Card>
  );
}

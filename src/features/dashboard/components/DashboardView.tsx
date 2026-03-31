import { Client } from '@/types/models.types';
import { LucideIcon } from 'lucide-react';
import { StatsGrid } from './StatsGrid';
import { RecentClients } from './RecentClients';
import { QuickActions } from './QuickActions';

/**
 * Dashboard View - Presentational Component
 *
 * Responsibilities:
 * - Render dashboard layout and structure
 * - Display header
 * - Compose child components (StatsGrid, RecentClients, QuickActions)
 *
 * Does NOT handle:
 * - Data fetching
 * - Business logic
 * - Data transformations
 */

export interface DashboardStat {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  iconColor: string;
  bgGradient: string;
  shadowColor: string;
}

interface DashboardViewProps {
  stats: DashboardStat[];
  clients: Client[];
  isLoading: boolean;
}

export function DashboardView({ stats, clients, isLoading }: DashboardViewProps) {
  return (
    <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Panel de Control
          </h1>
          <p className="text-slate-300 mt-2 max-w-2xl">
            ¡Bienvenido de vuelta! Aquí tienes una visión general de tu plataforma.
          </p>
        </div>

        <StatsGrid stats={stats} isLoading={isLoading} />

        <div className="grid gap-4 md:grid-cols-2">
          <RecentClients clients={clients} isLoading={isLoading} />
          <QuickActions />
        </div>
      </div>
    </section>
  );
}

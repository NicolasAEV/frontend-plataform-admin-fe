import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DashboardStat } from './DashboardView';

/**
 * Stats Grid - Presentational Component
 *
 * Responsibilities:
 * - Render grid of stat cards
 * - Display loading states
 * - Show icons, values, and descriptions
 *
 * Does NOT handle:
 * - Data fetching
 * - Statistics calculations
 * - Business logic
 */

interface StatsGridProps {
  stats: DashboardStat[];
  isLoading: boolean;
}

export function StatsGrid({ stats, isLoading }: StatsGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card
            key={stat.title}
            className="hover:shadow-orange-500/20 transition-all duration-300"
          >
            <CardHeader className="flex items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-slate-300">{stat.title}</CardTitle>
              <div className={`${stat.bgGradient} p-3 rounded-xl shadow-lg ${stat.shadowColor}`}>
                <Icon className={`h-6 w-6 ${stat.iconColor}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl sm:text-4xl font-bold text-white">
                {isLoading ? '...' : stat.value}
              </div>
              <p className="text-xs text-slate-400 mt-1">{stat.description}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

import { useMemo } from 'react';
import {
  useDashboardClients,
  useDashboardGrowthStats,
  useDashboardRoutines,
  useDashboardNutrition,
} from '../hooks/useDashboard';
import { Users, Dumbbell, UtensilsCrossed, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { DashboardView } from '../components/DashboardView';

/**
 * Dashboard Container - Smart Component
 *
 * Responsibilities:
 * - Fetch dashboard data via hooks (clients, routines, nutrition, growth stats)
 * - Calculate growth display values and styling
 * - Determine appropriate trend icon
 * - Prepare stats array with all necessary data
 * - Handle loading states
 * - Pass all data to presentational component
 *
 * Does NOT handle:
 * - UI rendering (delegated to DashboardView)
 * - Direct API calls (via hooks)
 */
export function DashboardContainer() {
  const { data: clientsData, isLoading: loadingClients } = useDashboardClients();
  const { data: growthStats, isLoading: loadingGrowth } = useDashboardGrowthStats();
  const { data: routinesData, isLoading: loadingRoutines } = useDashboardRoutines();
  const { data: nutritionData, isLoading: loadingNutrition } = useDashboardNutrition();

  /**
   * Calculate growth display values and styling based on growth stats
   */
  const growthDisplay = useMemo(() => {
    if (!growthStats) {
      return {
        value: '0%',
        isPositive: true,
        isNeutral: true,
        bgGradient: 'bg-linear-to-br from-slate-500 to-slate-600',
        shadowColor: 'shadow-slate-500/30',
      };
    }
    const { growthPercentage } = growthStats;
    const isPositive = growthPercentage >= 0;
    const isNeutral = growthPercentage === 0;
    const prefix = isPositive && !isNeutral ? '+' : '';

    // Determine styles based on growth status
    let bgGradient = 'bg-linear-to-br from-slate-500 to-slate-600';
    let shadowColor = 'shadow-slate-500/30';

    if (!isNeutral) {
      if (isPositive) {
        bgGradient = 'bg-linear-to-br from-purple-500 to-purple-600';
        shadowColor = 'shadow-purple-500/30';
      } else {
        bgGradient = 'bg-linear-to-br from-red-500 to-red-600';
        shadowColor = 'shadow-red-500/30';
      }
    }

    return {
      value: `${prefix}${growthPercentage}%`,
      isPositive,
      isNeutral,
      bgGradient,
      shadowColor,
    };
  }, [growthStats]);

  /**
   * Get appropriate trend icon based on growth status
   */
  const getTrendIcon = () => {
    if (growthDisplay.isNeutral) return Minus;
    if (growthDisplay.isPositive) return TrendingUp;
    return TrendingDown;
  };
  const TrendIcon = getTrendIcon();

  /**
   * Prepare stats array with all dashboard metrics
   */
  const stats = [
    {
      title: 'Total Clientes',
      value: clientsData?.total ?? 0,
      description: `${clientsData?.data.filter((c) => c.isActive).length ?? 0} activos`,
      icon: Users,
      iconColor: 'text-white',
      bgGradient: 'bg-linear-to-br from-orange-500 to-orange-600',
      shadowColor: 'shadow-orange-500/30',
    },
    {
      title: 'Rutinas Activas',
      value: routinesData?.data.filter((r) => !r.isArchived).length ?? 0,
      description: `${routinesData?.total ?? 0} creadas en total`,
      icon: Dumbbell,
      iconColor: 'text-white',
      bgGradient: 'bg-linear-to-br from-green-500 to-green-600',
      shadowColor: 'shadow-green-500/30',
    },
    {
      title: 'Planes Nutricionales',
      value: nutritionData?.data.filter((n) => !n.isArchived).length ?? 0,
      description: `${nutritionData?.total ?? 0} creados en total`,
      icon: UtensilsCrossed,
      iconColor: 'text-white',
      bgGradient: 'bg-linear-to-br from-blue-500 to-blue-600',
      shadowColor: 'shadow-blue-500/30',
    },
    {
      title: 'Crecimiento Clientes',
      value: growthDisplay.value,
      description: `${growthStats?.currentMonthClients ?? 0} este mes vs ${
        growthStats?.previousMonthClients ?? 0
      } el anterior`,
      icon: TrendIcon,
      iconColor: 'text-white',
      bgGradient: growthDisplay.bgGradient,
      shadowColor: growthDisplay.shadowColor,
    },
  ];

  const isLoading = loadingClients || loadingRoutines || loadingNutrition || loadingGrowth;

  return (
    <DashboardView
      stats={stats}
      clients={clientsData?.data.slice(0, 5) ?? []}
      isLoading={isLoading}
    />
  );
}

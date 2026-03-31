import { useQuery } from '@tanstack/react-query';
import { clientApi } from '@/api/clients/client.api';
import { routineApi } from '@/api/routines/routine.api';
import { nutritionApi } from '@/api/nutrition/nutrition.api';

/**
 * Dashboard Hooks - Application Layer
 *
 * Responsibilities:
 * - React Query setup for dashboard data
 * - Aggregate multiple data sources
 *
 * Does NOT handle:
 * - Business logic (would be in DashboardService if needed)
 * - Data transformations (done in container or service)
 * - UI logic
 */

export const useDashboardClients = () => {
  return useQuery({
    queryKey: ['clients', 1, 100],
    queryFn: () => clientApi.getClients(1, 100),
  });
};

export const useDashboardGrowthStats = () => {
  return useQuery({
    queryKey: ['clients-growth-stats'],
    queryFn: () => clientApi.getGrowthStats(),
  });
};

export const useDashboardRoutines = () => {
  return useQuery({
    queryKey: ['routines', 1, 100],
    queryFn: () => routineApi.getRoutines(1, 100),
  });
};

export const useDashboardNutrition = () => {
  return useQuery({
    queryKey: ['nutrition', 1, 100],
    queryFn: () => nutritionApi.getPlans(1, 100),
  });
};

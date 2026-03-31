import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Flame, UtensilsCrossed } from 'lucide-react';
import { formatDate } from '@/lib/utils';

interface PlanInfoCardProps {
  readonly description?: string | null;
  readonly targetCalories: number;
  readonly mealsCount: number;
  readonly createdAt: string;
}

export function PlanInfoCard({
  description,
  targetCalories,
  mealsCount,
  createdAt,
}: PlanInfoCardProps) {
  return (
    <Card className="hover:shadow-purple-500/20 transition-all duration-300">
      <CardHeader className="relative pb-6">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
        <CardTitle>Información General</CardTitle>
        <CardDescription>Resumen del plan de nutrición</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {description && (
          <div className="p-4 bg-slate-700/30 rounded-xl">
            <p className="text-sm font-semibold text-slate-300 mb-2">Descripción</p>
            <p className="text-base text-white leading-relaxed">{description}</p>
          </div>
        )}

        <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300">
          <div className="w-12 h-12 bg-linear-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30 shrink-0">
            <Flame className="h-6 w-6 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-300 mb-0.5">Calorías Objetivo</p>
            <p className="text-2xl font-bold text-white">{targetCalories} cal/día</p>
          </div>
        </div>

        <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300">
          <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 shrink-0">
            <UtensilsCrossed className="h-6 w-6 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-300 mb-0.5">Total de Comidas</p>
            <p className="text-2xl font-bold text-white">{mealsCount}</p>
          </div>
        </div>

        <div className="pt-4 relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
          <p className="text-xs text-slate-400 text-center">Creado el {formatDate(createdAt)}</p>
        </div>
      </CardContent>
    </Card>
  );
}

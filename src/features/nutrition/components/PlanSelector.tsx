import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Search, Flame } from 'lucide-react';
import type { NutritionPlan } from '@/types/models.types';

interface PlanSelectorItemProps {
  readonly plan: NutritionPlan;
  readonly isSelected: boolean;
  readonly onSelect: (planId: string) => void;
}

function PlanSelectorItem({ plan, isSelected, onSelect }: PlanSelectorItemProps) {
  return (
    <button
      type="button"
      onClick={() => onSelect(plan.id)}
      className={`p-3 rounded-lg cursor-pointer transition-all text-left ${
        isSelected
          ? 'bg-purple-500/20 border-2 border-purple-500'
          : 'bg-slate-700/30 hover:bg-slate-700/50 border-2 border-transparent'
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="font-semibold text-white">{plan.title}</p>
          {plan.description && (
            <p className="text-xs text-slate-400 mt-1 line-clamp-1">{plan.description}</p>
          )}
          <div className="flex items-center gap-2 mt-1">
            <Flame className="h-3 w-3 text-slate-400" />
            <p className="text-xs text-slate-400">
              {plan.targetCalories} cal - {plan.meals?.length ?? 0} comidas
            </p>
          </div>
        </div>
        {isSelected && <Badge className="bg-purple-500 text-white">Seleccionado</Badge>}
      </div>
    </button>
  );
}

interface PlanSelectorProps {
  readonly plans: NutritionPlan[] | undefined;
  readonly isLoading: boolean;
  readonly searchTerm: string;
  readonly onSearchChange: (value: string) => void;
  readonly selectedPlanId: string;
  readonly onPlanSelect: (planId: string) => void;
  readonly error?: string;
}

export function PlanSelector({
  plans,
  isLoading,
  searchTerm,
  onSearchChange,
  selectedPlanId,
  onPlanSelect,
  error,
}: PlanSelectorProps) {
  const hasPlans = plans && plans.length > 0;

  return (
    <div className="space-y-4">
      <Label className="text-lg text-white">Seleccionar Plan Nutricional</Label>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
        <Input
          placeholder="Buscar planes activos..."
          className="pl-10 bg-slate-700/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-purple-500/50"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {isLoading && <p className="text-sm text-slate-400">Cargando planes...</p>}

      {!isLoading && hasPlans && (
        <div className="grid gap-2 max-h-64 overflow-y-auto">
          {plans.map((plan) => (
            <PlanSelectorItem
              key={plan.id}
              plan={plan}
              isSelected={selectedPlanId === plan.id}
              onSelect={onPlanSelect}
            />
          ))}
        </div>
      )}

      {!isLoading && !hasPlans && (
        <p className="text-sm text-slate-400 text-center py-8">
          No se encontraron planes activos
        </p>
      )}

      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  );
}

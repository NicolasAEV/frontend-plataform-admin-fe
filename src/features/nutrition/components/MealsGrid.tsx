import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { UtensilsCrossed } from 'lucide-react';
import { MealType } from '@/types/api.types';
import type { Meal } from '@/types/models.types';

const mealTypeLabels: Record<MealType, string> = {
  [MealType.BREAKFAST]: 'Desayuno',
  [MealType.LUNCH]: 'Almuerzo',
  [MealType.DINNER]: 'Cena',
  [MealType.SNACK]: 'Snack',
};

interface MealCardProps {
  readonly meal: Meal;
}

function MealCard({ meal }: MealCardProps) {
  const sortedFoods = [...(meal.foods ?? [])].sort((a, b) => a.orderIndex - b.orderIndex);

  return (
    <div className="p-4 bg-slate-700/30 rounded-xl hover:bg-slate-700/50 transition-all duration-300 flex flex-col">
      <div className="flex items-center gap-3 mb-3">
        <Badge className="bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs py-0.5 px-2 shrink-0">
          {mealTypeLabels[meal.type]}
        </Badge>
        <h4 className="text-base font-semibold text-white truncate">{meal.name}</h4>
      </div>

      {sortedFoods.length > 0 ? (
        <div className="flex-1 space-y-2">
          {sortedFoods.map((food) => (
            <div
              key={food.id}
              className="flex items-center justify-between py-2 px-3 bg-slate-800/50 rounded-lg text-sm"
            >
              <span className="text-white truncate mr-3">{food.name}</span>
              <span className="text-slate-400 shrink-0">
                {food.quantity} {food.unit}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-slate-500 italic">Sin alimentos</p>
      )}
    </div>
  );
}

interface MealsGridProps {
  readonly meals: Meal[] | undefined;
}

export function MealsGrid({ meals }: MealsGridProps) {
  const sortedMeals = [...(meals ?? [])].sort((a, b) => a.orderIndex - b.orderIndex);

  return (
    <Card className="hover:shadow-green-500/20 transition-all duration-300">
      <CardHeader className="relative pb-4">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
        <CardTitle>Plan de Comidas</CardTitle>
        <CardDescription>Comidas y alimentos del día</CardDescription>
      </CardHeader>
      <CardContent className="pt-3">
        {sortedMeals.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {sortedMeals.map((meal) => (
              <MealCard key={meal.id} meal={meal} />
            ))}
          </div>
        ) : (
          <div className="text-center py-8 bg-slate-700/20 rounded-xl border-2 border-dashed border-slate-600/30">
            <UtensilsCrossed className="h-10 w-10 text-slate-400 mx-auto mb-3" />
            <p className="text-sm text-slate-400">No hay comidas definidas en este plan</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

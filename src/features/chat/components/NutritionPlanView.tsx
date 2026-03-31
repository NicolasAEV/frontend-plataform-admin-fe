import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GeneratedNutritionPlan } from '@/api/chat/chat.api';

interface NutritionPlanViewProps {
  plan: GeneratedNutritionPlan;
}

export function NutritionPlanView({ plan }: NutritionPlanViewProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h3 className="text-2xl font-bold text-white">{plan.title}</h3>
        <p className="text-slate-300">{plan.description}</p>
        {plan.summary && (
          <div className="bg-slate-700/30 rounded-lg p-4 mt-4">
            <p className="text-slate-300 text-sm">{plan.summary}</p>
          </div>
        )}
      </div>

      {/* Macros */}
      <div className="grid grid-cols-4 gap-4">
        <Card className="bg-slate-700/30">
          <CardContent className="pt-4 text-center">
            <p className="text-sm text-slate-400">Calorías</p>
            <p className="text-2xl font-bold text-white">
              {plan.targetCalories}
            </p>
            <p className="text-xs text-slate-400">kcal/día</p>
          </CardContent>
        </Card>
        <Card className="bg-slate-700/30">
          <CardContent className="pt-4 text-center">
            <p className="text-sm text-slate-400">Proteína</p>
            <p className="text-2xl font-bold text-purple-400">
              {plan.macros.protein}g
            </p>
          </CardContent>
        </Card>
        <Card className="bg-slate-700/30">
          <CardContent className="pt-4 text-center">
            <p className="text-sm text-slate-400">Carbohidratos</p>
            <p className="text-2xl font-bold text-blue-400">
              {plan.macros.carbs}g
            </p>
          </CardContent>
        </Card>
        <Card className="bg-slate-700/30">
          <CardContent className="pt-4 text-center">
            <p className="text-sm text-slate-400">Grasas</p>
            <p className="text-2xl font-bold text-yellow-400">
              {plan.macros.fats}g
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Meals */}
      <div className="space-y-4">
        {plan.meals.map((meal, mealIndex) => (
          <Card key={mealIndex} className="bg-slate-700/30">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <CardTitle className="text-lg text-purple-400">
                  {meal.name}
                </CardTitle>
                <Badge
                  variant="outline"
                  className="border-slate-600 text-slate-400"
                >
                  {meal.type}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {meal.foods.map((food, foodIndex) => (
                  <li
                    key={foodIndex}
                    className="flex justify-between items-center py-2 border-b border-slate-700/50 last:border-0"
                  >
                    <span className="text-white">{food.name}</span>
                    <span className="text-slate-400">
                      {food.quantity} {food.unit}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

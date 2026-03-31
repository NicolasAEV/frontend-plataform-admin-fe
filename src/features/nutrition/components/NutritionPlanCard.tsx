import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { UtensilsCrossed, Flame, Archive, ArchiveRestore, Trash2, User } from 'lucide-react';
import { NutritionPlan } from '@/types/models.types';

interface NutritionPlanCardProps {
  plan: NutritionPlan;
  onDelete: () => void;
  onArchive: () => void;
  onUnarchive: () => void;
  isDeleting: boolean;
  isArchiving: boolean;
  isUnarchiving: boolean;
}

export function NutritionPlanCard({
  plan,
  onDelete,
  onArchive,
  onUnarchive,
  isDeleting,
  isArchiving,
  isUnarchiving
}: NutritionPlanCardProps) {
  return (
    <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl hover:shadow-purple-500/20 transition-all duration-300">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <Link to={`/app/nutrition/${plan.id}`}>
              <CardTitle className="text-white hover:text-purple-400 transition-colors cursor-pointer">
                {plan.title}
              </CardTitle>
            </Link>
            <CardDescription className="mt-2 text-slate-300">
              {plan.description}
            </CardDescription>
            {plan.clientId && plan.client && (
              <div className="flex items-center gap-2 mt-2">
                <Badge className="bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  <User className="h-3 w-3 mr-1" />
                  Personalizado: {plan.client.firstName} {plan.client.lastName}
                </Badge>
              </div>
            )}
          </div>
          <Badge
            variant={plan.isArchived ? 'secondary' : 'default'}
            className={plan.isArchived ? 'bg-slate-700 text-slate-300' : 'bg-linear-to-r from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-500/30'}
          >
            Plantilla
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm bg-slate-700/30 shadow-md p-3 rounded-lg">
            <span className="text-slate-300 flex items-center gap-2">
              <Flame className="h-4 w-4 text-orange-400" />
              Calorías Objetivo
            </span>
            <span className="font-semibold text-white">{plan.targetCalories} kcal</span>
          </div>

          {plan.meals && plan.meals.length > 0 && (
            <div className="flex items-center gap-2 text-sm text-slate-300 bg-slate-700/30 shadow-md p-3 rounded-lg">
              <UtensilsCrossed className="h-4 w-4 text-purple-400" />
              <span className="font-medium">{plan.meals.length} comidas configuradas</span>
            </div>
          )}

          {plan.macros && (
            <div className="bg-slate-700/30 shadow-md p-3 rounded-lg">
              <div className="flex justify-between items-center text-xs text-slate-300">
                <span>Proteína: {plan.macros.protein}g</span>
                <span>Carbos: {plan.macros.carbs}g</span>
                <span>Grasas: {plan.macros.fats}g</span>
              </div>
            </div>
          )}

          <div className="h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>

          <div className="flex gap-2">
            <Link to={`/app/nutrition/${plan.id}/edit`} className="flex-1">
              <Button variant="outline" size="sm" className="w-full border-0 text-slate-300 hover:bg-slate-700 hover:text-white">
                Editar
              </Button>
            </Link>
            <Link to={`/app/nutrition/${plan.id}/assign`} className="flex-1">
              <Button variant="outline" size="sm" className="w-full border-0 text-slate-300 hover:bg-slate-700 hover:text-white">
                Asignar
              </Button>
            </Link>
            {!plan.isArchived ? (
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-400 hover:text-slate-300 hover:bg-slate-700/50"
                onClick={onArchive}
                disabled={isArchiving}
                title="Archivar"
              >
                <Archive className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
                onClick={onUnarchive}
                disabled={isUnarchiving}
                title="Restaurar"
              >
                <ArchiveRestore className="h-4 w-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
              onClick={onDelete}
              disabled={isDeleting}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

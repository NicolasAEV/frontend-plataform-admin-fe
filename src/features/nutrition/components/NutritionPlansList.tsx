import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Flame, Archive, ArchiveRestore, Trash2 } from 'lucide-react';
import { NutritionPlan } from '@/types/models.types';

interface NutritionPlansListProps {
  readonly plans: NutritionPlan[];
  readonly onDelete: (id: string) => void;
  readonly onArchive: (id: string) => void;
  readonly onUnarchive: (id: string) => void;
  readonly isDeleting: boolean;
  readonly isArchiving: boolean;
  readonly isUnarchiving: boolean;
}

export function NutritionPlansList({
  plans,
  onDelete,
  onArchive,
  onUnarchive,
  isDeleting,
  isArchiving,
  isUnarchiving,
}: NutritionPlansListProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {plans.map((plan) => (
        <Card
          key={plan.id}
          className="bg-slate-800/70 backdrop-blur rounded-2xl hover:border-purple-500/50 hover:shadow-2xl transition-all duration-300"
        >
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
              </div>
              <Badge
                variant={plan.isArchived ? 'secondary' : 'default'}
                className={
                  plan.isArchived
                    ? 'bg-slate-700 text-slate-300'
                    : 'bg-linear-to-r from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-500/30'
                }
              >
                {plan.isArchived ? 'Archivado' : 'Activo'}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {/* Calories */}
              <div className="flex items-center gap-2 text-sm bg-slate-700/30 shadow-md p-3 rounded-lg">
                <Flame className="h-5 w-5 text-purple-400" />
                <span className="font-semibold text-white">{plan.targetCalories} calorías/día</span>
              </div>

              {/* Macros */}
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="text-center p-2 bg-slate-700/30 shadow-md rounded">
                  <p className="text-slate-400 text-xs">Proteína</p>
                  <p className="font-semibold text-white">{plan.macros.protein}g</p>
                </div>
                <div className="text-center p-2 bg-slate-700/30 shadow-md rounded">
                  <p className="text-slate-400 text-xs">Carbohidratos</p>
                  <p className="font-semibold text-white">{plan.macros.carbs}g</p>
                </div>
                <div className="text-center p-2 bg-slate-700/30 shadow-md rounded">
                  <p className="text-slate-400 text-xs">Grasas</p>
                  <p className="font-semibold text-white">{plan.macros.fats}g</p>
                </div>
              </div>

              {/* Divider */}
              <div className="h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>

              {/* Meals count */}
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-300">Comidas</span>
                <span className="font-semibold text-purple-400 bg-purple-500/10 px-2 py-1 rounded">
                  {plan.meals?.length ?? 0}
                </span>
              </div>

              {/* Divider */}
              <div className="h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>

              {/* Actions */}
              <div className="flex gap-2">
                <Link to={`/app/nutrition/${plan.id}/edit`} className="flex-1">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-0 text-slate-300 hover:bg-slate-700 hover:text-white"
                  >
                    Editar
                  </Button>
                </Link>
                <Link to={`/app/nutrition/${plan.id}/assign`} className="flex-1">
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-0 text-slate-300 hover:bg-slate-700 hover:text-white"
                  >
                    Asignar
                  </Button>
                </Link>
                {plan.isArchived ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
                    onClick={() => onUnarchive(plan.id)}
                    disabled={isUnarchiving}
                    title="Restaurar"
                  >
                    <ArchiveRestore className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-slate-400 hover:text-slate-300 hover:bg-slate-700/50"
                    onClick={() => onArchive(plan.id)}
                    disabled={isArchiving}
                    title="Archivar"
                  >
                    <Archive className="h-4 w-4" />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                  onClick={() => onDelete(plan.id)}
                  disabled={isDeleting}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

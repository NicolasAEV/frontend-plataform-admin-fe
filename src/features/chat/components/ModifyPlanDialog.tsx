import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, Sparkles } from 'lucide-react';
import { useModifyPlan } from '../hooks/useChat';
import { PlanType } from '@/api/chat/chat.api';
import { useToast } from '@/contexts/ToastContext';
import { routineApi } from '@/api/routines/routine.api';
import { nutritionApi } from '@/api/nutrition/nutrition.api';
import { CreateRoutineDto } from '@/lib/schemas/routine.schema';
import { CreateNutritionPlanDto } from '@/lib/schemas/nutrition.schema';
import { RoutineType, MealType } from '@/types/api.types';

interface ModifyPlanDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  planId: string;
  planType: PlanType;
  planTitle: string;
  onSuccess?: () => void;
}

export function ModifyPlanDialog({
  open,
  onOpenChange,
  planId,
  planType,
  planTitle,
  onSuccess,
}: ModifyPlanDialogProps) {
  const [modificationPrompt, setModificationPrompt] = useState('');
  const modifyMutation = useModifyPlan();
  const toast = useToast();

  const saveRoutineMutation = useMutation({
    mutationFn: (data: CreateRoutineDto) => routineApi.updateRoutine(planId, data),
    onSuccess: () => {
      toast.success('Rutina modificada y guardada exitosamente');
      setModificationPrompt('');
      onOpenChange(false);
      onSuccess?.();
    },
    onError: (error: Error) => {
      toast.error(`Error al guardar: ${error.message}`);
    },
  });

  const saveNutritionMutation = useMutation({
    mutationFn: (data: CreateNutritionPlanDto) => nutritionApi.updatePlan(planId, data),
    onSuccess: () => {
      toast.success('Plan nutricional modificado y guardado exitosamente');
      setModificationPrompt('');
      onOpenChange(false);
      onSuccess?.();
    },
    onError: (error: Error) => {
      toast.error(`Error al guardar: ${error.message}`);
    },
  });

  const handleModify = async () => {
    if (!modificationPrompt.trim()) {
      toast.warning('Por favor ingresa las modificaciones que deseas realizar');
      return;
    }

    modifyMutation.mutate(
      {
        planId,
        planType,
        modificationPrompt: modificationPrompt.trim(),
      },
      {
        onSuccess: async (response) => {
          toast.success('Plan modificado con IA exitosamente');

          // Convertir y guardar automáticamente
          const data = response.data;

          if (planType === 'routine' && 'days' in data) {
            // Convertir a DTO de rutina
            const exercises: any[] = [];
            let orderIndex = 0;

            for (const day of data.days) {
              for (const ex of day.exercises) {
                exercises.push({
                  name: `${day.dayName} - ${ex.name}`,
                  sets: ex.sets,
                  repsScheme: ex.repsScheme,
                  restSeconds: ex.restSeconds,
                  notes: ex.notes,
                  muscleGroups: ex.muscleGroups,
                  orderIndex: orderIndex++,
                });
              }
            }

            const routineDto: CreateRoutineDto = {
              title: data.title,
              description: data.description || data.summary,
              type: RoutineType.TEMPLATE,
              durationWeeks: data.durationWeeks,
              exercises,
            };

            saveRoutineMutation.mutate(routineDto);
          } else if (planType === 'nutrition' && 'meals' in data) {
            // Convertir a DTO de plan nutricional
            const meals = data.meals.map((meal: any, mealIndex: number) => ({
              name: meal.name,
              type: meal.type as MealType,
              orderIndex: mealIndex,
              foods: meal.foods.map((food: any, foodIndex: number) => ({
                name: food.name,
                quantity: food.quantity,
                unit: food.unit,
                orderIndex: foodIndex,
              })),
            }));

            const nutritionDto: CreateNutritionPlanDto = {
              title: data.title,
              description: data.description || data.summary,
              targetCalories: data.targetCalories,
              macros: {
                protein: data.macros.protein,
                carbs: data.macros.carbs,
                fats: data.macros.fats,
              },
              meals,
            };

            saveNutritionMutation.mutate(nutritionDto);
          }
        },
        onError: (error: Error) => {
          toast.error(`Error al modificar: ${error.message}`);
        },
      }
    );
  };

  const isSaving = saveRoutineMutation.isPending || saveNutritionMutation.isPending;
  const isLoading = modifyMutation.isPending || isSaving;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] bg-slate-800 border-slate-700">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-white">
            <Sparkles className="h-5 w-5 text-orange-500" />
            Modificar {planType === 'routine' ? 'Rutina' : 'Plan Nutricional'} con IA
          </DialogTitle>
          <DialogDescription className="text-slate-400">
            Modificando: <span className="text-white font-medium">{planTitle}</span>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="modifications" className="text-slate-300">
              ¿Qué modificaciones deseas realizar?
            </Label>
            <Textarea
              id="modifications"
              placeholder={
                planType === 'routine'
                  ? 'Ej: Aumenta las series de ejercicios de pecho a 5, reduce el descanso a 60 segundos, y agrega un día de piernas'
                  : 'Ej: Aumenta las proteínas a 200g, reduce carbohidratos a 300g, y agrega una merienda pre-entreno'
              }
              value={modificationPrompt}
              onChange={(e) => setModificationPrompt(e.target.value)}
              className="min-h-[120px] bg-slate-700/50 border-slate-600 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500/50"
              disabled={isLoading}
            />
            <p className="text-xs text-slate-400">
              Sé específico sobre los cambios que deseas. La IA mantendrá todo lo demás igual.
            </p>
          </div>

          {modifyMutation.isSuccess && !isSaving && (
            <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
              <p className="text-sm text-green-400">
                ✓ Plan modificado con IA. Guardando cambios...
              </p>
            </div>
          )}

          {isSaving && (
            <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
              <p className="text-sm text-blue-400 flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Guardando modificaciones en el plan...
              </p>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
            className="bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
          >
            Cancelar
          </Button>
          <Button
            type="button"
            onClick={handleModify}
            disabled={isLoading || !modificationPrompt.trim()}
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {isSaving ? 'Guardando...' : 'Modificando...'}
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Modificar con IA
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

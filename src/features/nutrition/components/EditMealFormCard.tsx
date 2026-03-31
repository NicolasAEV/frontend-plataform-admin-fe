import { Control, UseFormRegister } from 'react-hook-form';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { UpdateNutritionPlanDto } from '@/lib/schemas/nutrition.schema';
import { MealType } from '@/types/api.types';
import { EditFoodsFieldArray } from './EditFoodsFieldArray';

interface EditMealFormCardProps {
  readonly mealIndex: number;
  readonly control: Control<UpdateNutritionPlanDto>;
  readonly register: UseFormRegister<UpdateNutritionPlanDto>;
  readonly onRemove: () => void;
  readonly canRemove: boolean;
}

export function EditMealFormCard({
  mealIndex,
  control,
  register,
  onRemove,
  canRemove,
}: EditMealFormCardProps) {
  return (
    <Card className="bg-slate-700/30 shadow-lg">
      <CardContent className="pt-6 space-y-4">
        <div className="flex items-start gap-4">
          <div className="flex-1 grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-slate-300">Nombre de la Comida</Label>
              <Input
                placeholder="ej. Desayuno"
                className="bg-slate-600/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-purple-500/50"
                {...register(`meals.${mealIndex}.name`)}
              />
            </div>

            <div className="space-y-2">
              <Label className="text-slate-300">Tipo</Label>
              <select
                className="flex h-10 w-full rounded-md border-0 bg-slate-600/50 text-white px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500/50 focus:outline-none"
                {...register(`meals.${mealIndex}.type`)}
              >
                <option value={MealType.BREAKFAST}>Desayuno</option>
                <option value={MealType.LUNCH}>Almuerzo</option>
                <option value={MealType.DINNER}>Cena</option>
                <option value={MealType.SNACK}>Snack</option>
              </select>
            </div>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
            onClick={onRemove}
            disabled={!canRemove}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>

        <EditFoodsFieldArray
          mealIndex={mealIndex}
          control={control}
          register={register}
        />
      </CardContent>
    </Card>
  );
}

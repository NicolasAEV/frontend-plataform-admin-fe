import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { UseFormRegister } from 'react-hook-form';
import { CreateNutritionPlanDto } from '@/lib/schemas/nutrition.schema';

interface FoodInputRowProps {
  readonly mealIndex: number;
  readonly foodIndex: number;
  readonly register: UseFormRegister<CreateNutritionPlanDto>;
  readonly onRemove: () => void;
  readonly canRemove: boolean;
}

export function FoodInputRow({
  mealIndex,
  foodIndex,
  register,
  onRemove,
  canRemove,
}: FoodInputRowProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 grid grid-cols-3 gap-3">
        <Input
          placeholder="Nombre del alimento"
          className="bg-slate-600/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-purple-500/50"
          {...register(`meals.${mealIndex}.foods.${foodIndex}.name`)}
        />
        <Input
          placeholder="Cantidad"
          className="bg-slate-600/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-purple-500/50"
          {...register(`meals.${mealIndex}.foods.${foodIndex}.quantity`)}
        />
        <Input
          placeholder="Unidad"
          className="bg-slate-600/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-purple-500/50"
          {...register(`meals.${mealIndex}.foods.${foodIndex}.unit`)}
        />
      </div>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="text-red-400 hover:text-red-300 hover:bg-red-500/10 shrink-0"
        onClick={onRemove}
        disabled={!canRemove}
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}

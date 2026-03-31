import { useFieldArray, Control, UseFormRegister } from 'react-hook-form';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { CreateNutritionPlanDto } from '@/lib/schemas/nutrition.schema';
import { FoodInputRow } from './FoodInputRow';

interface FoodsFieldArrayProps {
  readonly mealIndex: number;
  readonly control: Control<CreateNutritionPlanDto>;
  readonly register: UseFormRegister<CreateNutritionPlanDto>;
}

export function FoodsFieldArray({ mealIndex, control, register }: FoodsFieldArrayProps) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `meals.${mealIndex}.foods` as const,
  });

  const handleAddFood = () => {
    append({ name: '', quantity: '', unit: '', orderIndex: fields.length });
  };

  return (
    <div className="pl-4 space-y-3">
      <div className="flex items-center justify-between">
        <Label className="text-sm text-slate-300">Alimentos</Label>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
          onClick={handleAddFood}
        >
          <Plus className="h-4 w-4 mr-1" />
          Agregar Alimento
        </Button>
      </div>
      {fields.map((food, foodIndex) => (
        <FoodInputRow
          key={food.id}
          mealIndex={mealIndex}
          foodIndex={foodIndex}
          register={register}
          onRemove={() => remove(foodIndex)}
          canRemove={fields.length > 1}
        />
      ))}
    </div>
  );
}

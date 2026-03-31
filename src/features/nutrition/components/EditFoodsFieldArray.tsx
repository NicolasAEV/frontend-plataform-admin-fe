import { useFieldArray, Control, UseFormRegister } from 'react-hook-form';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';
import { UpdateNutritionPlanDto } from '@/lib/schemas/nutrition.schema';

interface EditFoodInputRowProps {
  readonly mealIndex: number;
  readonly foodIndex: number;
  readonly register: UseFormRegister<UpdateNutritionPlanDto>;
  readonly onRemove: () => void;
  readonly canRemove: boolean;
}

function EditFoodInputRow({
  mealIndex,
  foodIndex,
  register,
  onRemove,
  canRemove,
}: EditFoodInputRowProps) {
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

interface EditFoodsFieldArrayProps {
  readonly mealIndex: number;
  readonly control: Control<UpdateNutritionPlanDto>;
  readonly register: UseFormRegister<UpdateNutritionPlanDto>;
}

export function EditFoodsFieldArray({
  mealIndex,
  control,
  register,
}: EditFoodsFieldArrayProps) {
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
        <EditFoodInputRow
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

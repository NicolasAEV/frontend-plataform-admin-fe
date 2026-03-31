import { Link } from 'react-router-dom';
import { UseFormRegister, FieldErrors, Control, FieldArrayWithId } from 'react-hook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Plus, Save } from 'lucide-react';
import { UpdateNutritionPlanDto } from '@/lib/schemas/nutrition.schema';
import { EditMealFormCard } from './EditMealFormCard';

interface MacroPercentageInputsProps {
  readonly proteinPct: number;
  readonly carbsPct: number;
  readonly fatsPct: number;
  readonly onProteinChange: (value: number) => void;
  readonly onCarbsChange: (value: number) => void;
  readonly onFatsChange: (value: number) => void;
}

function MacroPercentageInputs({
  proteinPct,
  carbsPct,
  fatsPct,
  onProteinChange,
  onCarbsChange,
  onFatsChange,
}: MacroPercentageInputsProps) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="space-y-2">
        <Label className="text-slate-300">Proteína (%)</Label>
        <Input
          type="number"
          min={0}
          max={100}
          value={proteinPct}
          onChange={(e) => onProteinChange(Number(e.target.value) || 0)}
          className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-purple-500/50"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-slate-300">Carbohidratos (%)</Label>
        <Input
          type="number"
          min={0}
          max={100}
          value={carbsPct}
          onChange={(e) => onCarbsChange(Number(e.target.value) || 0)}
          className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-purple-500/50"
        />
      </div>
      <div className="space-y-2">
        <Label className="text-slate-300">Grasas (%)</Label>
        <Input
          type="number"
          min={0}
          max={100}
          value={fatsPct}
          onChange={(e) => onFatsChange(Number(e.target.value) || 0)}
          className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-purple-500/50"
        />
      </div>
    </div>
  );
}

interface MacroGramsDisplayProps {
  readonly protein: number | undefined;
  readonly carbs: number | undefined;
  readonly fats: number | undefined;
  readonly register: UseFormRegister<UpdateNutritionPlanDto>;
}

function MacroGramsDisplay({ protein, carbs, fats, register }: MacroGramsDisplayProps) {
  return (
    <div className="grid grid-cols-3 gap-4">
      <div className="space-y-2">
        <Label className="text-slate-400 text-sm">Gramos de Proteína</Label>
        <div className="h-10 flex items-center px-3 bg-slate-600/30 rounded-md text-white font-semibold">
          {protein || 0}g
        </div>
        <input type="hidden" {...register('macros.protein', { valueAsNumber: true })} />
      </div>
      <div className="space-y-2">
        <Label className="text-slate-400 text-sm">Gramos de Carbohidratos</Label>
        <div className="h-10 flex items-center px-3 bg-slate-600/30 rounded-md text-white font-semibold">
          {carbs || 0}g
        </div>
        <input type="hidden" {...register('macros.carbs', { valueAsNumber: true })} />
      </div>
      <div className="space-y-2">
        <Label className="text-slate-400 text-sm">Gramos de Grasas</Label>
        <div className="h-10 flex items-center px-3 bg-slate-600/30 rounded-md text-white font-semibold">
          {fats || 0}g
        </div>
        <input type="hidden" {...register('macros.fats', { valueAsNumber: true })} />
      </div>
    </div>
  );
}

interface EditNutritionFormProps {
  readonly register: UseFormRegister<UpdateNutritionPlanDto>;
  readonly control: Control<UpdateNutritionPlanDto>;
  readonly errors: FieldErrors<UpdateNutritionPlanDto>;
  readonly onSubmit: () => void;
  readonly isPending: boolean;
  readonly cancelPath: string;
  // Macros
  readonly proteinPct: number;
  readonly carbsPct: number;
  readonly fatsPct: number;
  readonly totalPct: number;
  readonly onProteinChange: (value: number) => void;
  readonly onCarbsChange: (value: number) => void;
  readonly onFatsChange: (value: number) => void;
  readonly watchedMacros: { protein: number | undefined; carbs: number | undefined; fats: number | undefined };
  // Meals
  readonly mealFields: FieldArrayWithId<UpdateNutritionPlanDto, 'meals', 'id'>[];
  readonly onAddMeal: () => void;
  readonly onRemoveMeal: (index: number) => void;
}

export function EditNutritionForm({
  register,
  control,
  errors,
  onSubmit,
  isPending,
  cancelPath,
  proteinPct,
  carbsPct,
  fatsPct,
  totalPct,
  onProteinChange,
  onCarbsChange,
  onFatsChange,
  watchedMacros,
  mealFields,
  onAddMeal,
  onRemoveMeal,
}: EditNutritionFormProps) {
  return (
    <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl">
      <CardHeader>
        <CardTitle className="text-white text-xl">Información del Plan</CardTitle>
        <CardDescription className="text-slate-300">
          Modifica los detalles del plan de nutrición
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-slate-300">
                Título del Plan
              </Label>
              <Input
                id="title"
                placeholder="ej. Plan de Ganancia Muscular"
                className="bg-slate-700/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-purple-500/50"
                {...register('title')}
              />
              {errors.title && <p className="text-sm text-red-400">{errors.title.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="targetCalories" className="text-slate-300">
                Calorías Objetivo
              </Label>
              <Input
                id="targetCalories"
                type="number"
                className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-purple-500/50"
                {...register('targetCalories', { valueAsNumber: true })}
              />
              {errors.targetCalories && (
                <p className="text-sm text-red-400">{errors.targetCalories.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-slate-300">
              Descripción
            </Label>
            <Textarea
              id="description"
              placeholder="Describe el plan de nutrición..."
              className="bg-slate-700/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-purple-500/50"
              {...register('description')}
            />
          </div>

          {/* Macros */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-lg text-white">Macronutrientes</Label>
              <div
                className={`text-sm px-3 py-1 rounded-full ${
                  totalPct === 100
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-red-500/20 text-red-400'
                }`}
              >
                Total: {totalPct}%
              </div>
            </div>

            <MacroPercentageInputs
              proteinPct={proteinPct}
              carbsPct={carbsPct}
              fatsPct={fatsPct}
              onProteinChange={onProteinChange}
              onCarbsChange={onCarbsChange}
              onFatsChange={onFatsChange}
            />

            <MacroGramsDisplay
              protein={watchedMacros.protein}
              carbs={watchedMacros.carbs}
              fats={watchedMacros.fats}
              register={register}
            />

            {totalPct !== 100 && (
              <p className="text-sm text-amber-400">
                ⚠️ Los porcentajes deben sumar 100% para una distribución óptima
              </p>
            )}
          </div>

          {/* Meals */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label className="text-lg text-white">Comidas</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="border-0 bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 hover:shadow-lg hover:shadow-purple-500/20"
                onClick={onAddMeal}
              >
                <Plus className="h-4 w-4 mr-2" />
                Añadir Comida
              </Button>
            </div>

            {mealFields.map((mealField, mealIndex) => (
              <EditMealFormCard
                key={mealField.id}
                mealIndex={mealIndex}
                control={control}
                register={register}
                onRemove={() => onRemoveMeal(mealIndex)}
                canRemove={mealFields.length > 1}
              />
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-end">
            <Link to={cancelPath}>
              <Button
                type="button"
                variant="outline"
                className="border-0 text-slate-300 hover:bg-slate-700 hover:text-white"
              >
                Cancelar
              </Button>
            </Link>
            <Button
              type="submit"
              disabled={isPending}
              className="bg-linear-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-lg shadow-purple-500/40"
            >
              <Save className="h-4 w-4 mr-2" />
              {isPending ? 'Guardando...' : 'Guardar Cambios'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

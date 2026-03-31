import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus } from 'lucide-react';
import { useNutritionForm } from '../hooks/useNutritionForm';
import { MacroPercentageInput } from './MacroPercentageInput';
import { MacroGramsDisplay } from './MacroGramsDisplay';
import { MealFormCard } from './MealFormCard';

interface CreateNutritionPlanFormProps {
  readonly onClose: () => void;
}

export function CreateNutritionPlanForm({ onClose }: CreateNutritionPlanFormProps) {
  const {
    register,
    handleSubmit,
    control,
    errors,
    watchedMacros,
    macroCalculator,
    mealFields,
    addMeal,
    removeMeal,
    isSubmitting,
    handleCancel,
  } = useNutritionForm({
    onSuccess: onClose,
  });

  const handleCancelClick = () => {
    handleCancel();
    onClose();
  };

  return (
    <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl">
      <CardHeader>
        <CardTitle className="text-white text-xl">Crear Plan de Nutrición</CardTitle>
        <CardDescription className="text-slate-300">
          Diseña un plan de alimentación con objetivos de calorías y macros
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-slate-300">Título del Plan</Label>
              <Input
                id="title"
                placeholder="ej. Plan de Ganancia Muscular"
                className="bg-slate-700/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-purple-500/50"
                {...register('title')}
              />
              {errors.title && (
                <p className="text-sm text-red-400">{errors.title.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="targetCalories" className="text-slate-300">Calorías Objetivo</Label>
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
            <Label htmlFor="description" className="text-slate-300">Descripción</Label>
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
                  macroCalculator.isValidTotal
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-red-500/20 text-red-400'
                }`}
              >
                Total: {macroCalculator.totalPct}%
              </div>
            </div>

            {/* Percentage Inputs */}
            <div className="grid grid-cols-3 gap-4">
              <MacroPercentageInput
                label="Proteína"
                value={macroCalculator.proteinPct}
                onChange={macroCalculator.handleProteinChange}
              />
              <MacroPercentageInput
                label="Carbohidratos"
                value={macroCalculator.carbsPct}
                onChange={macroCalculator.handleCarbsChange}
              />
              <MacroPercentageInput
                label="Grasas"
                value={macroCalculator.fatsPct}
                onChange={macroCalculator.handleFatsChange}
              />
            </div>

            {/* Calculated Grams */}
            <div className="grid grid-cols-3 gap-4">
              <MacroGramsDisplay label="Gramos de Proteína" grams={watchedMacros.protein || 0} />
              <MacroGramsDisplay label="Gramos de Carbohidratos" grams={watchedMacros.carbs || 0} />
              <MacroGramsDisplay label="Gramos de Grasas" grams={watchedMacros.fats || 0} />
            </div>

            {/* Hidden inputs for form submission */}
            <input type="hidden" {...register('macros.protein', { valueAsNumber: true })} />
            <input type="hidden" {...register('macros.carbs', { valueAsNumber: true })} />
            <input type="hidden" {...register('macros.fats', { valueAsNumber: true })} />

            {!macroCalculator.isValidTotal && (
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
                onClick={addMeal}
              >
                <Plus className="h-4 w-4 mr-2" />
                Añadir Comida
              </Button>
            </div>

            {mealFields.map((mealField, mealIndex) => (
              <MealFormCard
                key={mealField.id}
                mealIndex={mealIndex}
                control={control}
                register={register}
                onRemove={() => removeMeal(mealIndex)}
                canRemove={mealFields.length > 1}
              />
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-3 justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={handleCancelClick}
              className="border-0 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-linear-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-lg shadow-purple-500/40"
            >
              {isSubmitting ? 'Creando...' : 'Crear Plan'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

import { useCallback } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreateNutritionPlanSchema, CreateNutritionPlanDto } from '@/lib/schemas/nutrition.schema';
import { MealType } from '@/types/api.types';
import { useCreateNutritionPlan } from './useNutrition';
import { useMacroCalculator } from './useMacroCalculator';

const DEFAULT_FORM_VALUES: CreateNutritionPlanDto = {
  title: '',
  description: '',
  targetCalories: 2000,
  macros: {
    protein: 175,
    carbs: 175,
    fats: 67,
  },
  meals: [
    {
      name: 'Desayuno',
      type: MealType.BREAKFAST,
      orderIndex: 0,
      foods: [{ name: '', quantity: '', unit: '', orderIndex: 0 }],
    },
  ],
};

interface UseNutritionFormOptions {
  readonly onSuccess?: () => void;
}

export function useNutritionForm(options: UseNutritionFormOptions = {}) {
  const { onSuccess } = options;
  const createMutation = useCreateNutritionPlan();

  const form = useForm<CreateNutritionPlanDto>({
    resolver: zodResolver(CreateNutritionPlanSchema),
    defaultValues: DEFAULT_FORM_VALUES,
  });

  const { register, handleSubmit, control, formState, reset, watch, setValue } = form;
  const { errors } = formState;

  const targetCalories = watch('targetCalories');
  const watchedMacros = {
    protein: watch('macros.protein'),
    carbs: watch('macros.carbs'),
    fats: watch('macros.fats'),
  };

  // Macro calculator hook
  const macroCalculator = useMacroCalculator(targetCalories, setValue);

  // Meals field array
  const {
    fields: mealFields,
    append: appendMeal,
    remove: removeMeal,
  } = useFieldArray({
    control,
    name: 'meals',
  });

  const addMeal = useCallback(() => {
    appendMeal({
      name: '',
      type: MealType.SNACK,
      orderIndex: mealFields.length,
      foods: [{ name: '', quantity: '', unit: '', orderIndex: 0 }],
    });
  }, [appendMeal, mealFields.length]);

  const onSubmit = useCallback(
    (formData: CreateNutritionPlanDto) => {
      createMutation.mutate(formData, {
        onSuccess: () => {
          reset(DEFAULT_FORM_VALUES);
          macroCalculator.resetPercentages();
          onSuccess?.();
        },
      });
    },
    [createMutation, reset, macroCalculator, onSuccess]
  );

  const handleCancel = useCallback(() => {
    reset(DEFAULT_FORM_VALUES);
    macroCalculator.resetPercentages();
  }, [reset, macroCalculator]);

  return {
    // Form methods
    register,
    handleSubmit: handleSubmit(onSubmit),
    control,
    errors,
    reset,
    watch,
    
    // Form state
    isSubmitting: createMutation.isPending,
    
    // Watched values
    targetCalories,
    watchedMacros,
    
    // Macro calculator
    macroCalculator,
    
    // Meals
    mealFields,
    addMeal,
    removeMeal,
    
    // Actions
    handleCancel,
  };
}

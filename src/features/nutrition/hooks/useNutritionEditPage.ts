import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNutritionPlan, useUpdateNutritionPlan } from './useNutrition';
import { UpdateNutritionPlanSchema, UpdateNutritionPlanDto } from '@/lib/schemas/nutrition.schema';
import { MealType } from '@/types/api.types';

// Helper function to calculate macros from percentages and calories
const calculateMacrosFromPercentage = (
  calories: number,
  proteinPct: number,
  carbsPct: number,
  fatsPct: number
) => {
  const protein = Math.round((calories * (proteinPct / 100)) / 4);
  const carbs = Math.round((calories * (carbsPct / 100)) / 4);
  const fats = Math.round((calories * (fatsPct / 100)) / 9);
  return { protein, carbs, fats };
};

// Helper function to calculate percentages from macros and calories
const calculatePercentageFromMacros = (
  calories: number,
  protein: number,
  carbs: number,
  fats: number
) => {
  if (calories <= 0) return { proteinPct: 35, carbsPct: 35, fatsPct: 30 };
  const proteinPct = Math.round(((protein * 4) / calories) * 100);
  const carbsPct = Math.round(((carbs * 4) / calories) * 100);
  const fatsPct = Math.round(((fats * 9) / calories) * 100);
  return { proteinPct, carbsPct, fatsPct };
};

export function useNutritionEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: plan, isLoading } = useNutritionPlan(id ?? '');
  const updateMutation = useUpdateNutritionPlan();

  // Macro percentage state
  const [proteinPct, setProteinPct] = useState(35);
  const [carbsPct, setCarbsPct] = useState(35);
  const [fatsPct, setFatsPct] = useState(30);
  const [initialLoadDone, setInitialLoadDone] = useState(false);

  const form = useForm<UpdateNutritionPlanDto>({
    resolver: zodResolver(UpdateNutritionPlanSchema),
  });

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
    watch,
    setValue,
  } = form;

  const {
    fields: mealFields,
    append: appendMeal,
    remove: removeMeal,
  } = useFieldArray({
    control,
    name: 'meals',
  });

  // Watch targetCalories to recalculate macros
  const targetCalories = watch('targetCalories');
  const watchedMacros = {
    protein: watch('macros.protein'),
    carbs: watch('macros.carbs'),
    fats: watch('macros.fats'),
  };
  const totalPct = proteinPct + carbsPct + fatsPct;

  // Load plan data into form when it's available
  useEffect(() => {
    if (plan && !initialLoadDone) {
      const {
        proteinPct: pPct,
        carbsPct: cPct,
        fatsPct: fPct,
      } = calculatePercentageFromMacros(
        plan.targetCalories,
        plan.macros.protein,
        plan.macros.carbs,
        plan.macros.fats
      );
      setProteinPct(pPct);
      setCarbsPct(cPct);
      setFatsPct(fPct);

      reset({
        title: plan.title,
        description: plan.description,
        targetCalories: plan.targetCalories,
        macros: plan.macros,
        meals:
          plan.meals?.map((meal) => ({
            name: meal.name,
            type: meal.type,
            orderIndex: meal.orderIndex,
            foods:
              meal.foods?.map((food) => ({
                name: food.name,
                quantity: food.quantity,
                unit: food.unit,
                orderIndex: food.orderIndex,
              })) ?? [],
          })) ?? [],
      });
      setInitialLoadDone(true);
    }
  }, [plan, reset, initialLoadDone]);

  // Recalculate macros when calories or percentages change (only after initial load)
  useEffect(() => {
    if (initialLoadDone && targetCalories && targetCalories > 0) {
      const { protein, carbs, fats } = calculateMacrosFromPercentage(
        targetCalories,
        proteinPct,
        carbsPct,
        fatsPct
      );
      setValue('macros.protein', protein);
      setValue('macros.carbs', carbs);
      setValue('macros.fats', fats);
    }
  }, [targetCalories, proteinPct, carbsPct, fatsPct, setValue, initialLoadDone]);

  const onSubmit = (formData: UpdateNutritionPlanDto) => {
    if (!id) return;

    updateMutation.mutate(
      { id, data: formData },
      {
        onSuccess: () => {
          navigate(`/app/nutrition/${id}`);
        },
      }
    );
  };

  const handleAddMeal = () => {
    appendMeal({
      name: '',
      type: MealType.SNACK,
      orderIndex: mealFields.length,
      foods: [{ name: '', quantity: '', unit: '', orderIndex: 0 }],
    });
  };

  return {
    id,
    plan,
    isLoading,

    // Form
    form,
    register,
    handleSubmit,
    control,
    errors,
    onSubmit,

    // Meals
    mealFields,
    appendMeal: handleAddMeal,
    removeMeal,

    // Macros
    proteinPct,
    setProteinPct,
    carbsPct,
    setCarbsPct,
    fatsPct,
    setFatsPct,
    totalPct,
    watchedMacros,

    // Mutation
    updateMutation,
  };
}

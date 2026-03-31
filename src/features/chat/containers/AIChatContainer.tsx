import { useState, useRef } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { useGeneratePlan } from '../hooks/useChat';
import { routineApi } from '@/api/routines/routine.api';
import { nutritionApi } from '@/api/nutrition/nutrition.api';
import { RoutineType, MealType } from '@/types/api.types';
import { CreateRoutineDto, Exercise } from '@/lib/schemas/routine.schema';
import { CreateNutritionPlanDto, Meal, Food } from '@/lib/schemas/nutrition.schema';
import {
  PlanType,
  GeneratedRoutinePlan,
  GeneratedNutritionPlan,
  NutritionPace,
  TrainingGoal,
} from '@/api/chat/chat.api';
import { AIChatForm } from '../components/AIChatForm';
import { useToast } from '@/contexts/ToastContext';
import { Client } from '@/types/models.types';

/**
 * AI Chat Container - Smart Component
 *
 * Responsibilities:
 * - Manage form state (prompt, planType, selectedFile)
 * - Handle AI plan generation via useGeneratePlan hook
 * - Handle plan saving mutations (routine/nutrition)
 * - Convert AI-generated plans to DTO format
 * - Handle file upload validation and state
 * - Navigate to appropriate pages after save
 * - Determine plan type (routine vs nutrition)
 * - Pass all data and handlers to presentational component
 *
 * Does NOT handle:
 * - UI rendering (delegated to AIChatForm)
 * - Business logic (delegated to ChatService via hooks)
 * - Direct API calls (via hooks/mutations)
 */
export function AIChatContainer() {
  const navigate = useNavigate();
  const toast = useToast();
  const [prompt, setPrompt] = useState('');
  const [planType, setPlanType] = useState<PlanType>('routine');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [nutritionPace, setNutritionPace] = useState<NutritionPace>('moderate');
  const [trainingGoal, setTrainingGoal] = useState<TrainingGoal>('volume');
  const [isSaved, setIsSaved] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const generateMutation = useGeneratePlan();

  const saveRoutineMutation = useMutation({
    mutationFn: (data: CreateRoutineDto) => routineApi.createRoutine(data),
    onSuccess: () => {
      setIsSaved(true);
    },
  });

  const saveNutritionMutation = useMutation({
    mutationFn: (data: CreateNutritionPlanDto) => nutritionApi.createPlan(data),
    onSuccess: () => {
      setIsSaved(true);
    },
  });

  const isSaving = saveRoutineMutation.isPending || saveNutritionMutation.isPending;

  /**
   * Converts AI-generated routine plan to CreateRoutineDto format
   */
  const convertToRoutineDto = (plan: GeneratedRoutinePlan): CreateRoutineDto => {
    const exercises: Exercise[] = [];
    let orderIndex = 0;

    for (const day of plan.days) {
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

    return {
      title: plan.title,
      description: plan.description || plan.summary,
      type: RoutineType.TEMPLATE,
      durationWeeks: plan.durationWeeks,
      clientId: selectedClient?.id, // Asignar cliente si fue seleccionado
      exercises,
    };
  };

  /**
   * Converts AI-generated nutrition plan to CreateNutritionPlanDto format
   */
  const convertToNutritionDto = (plan: GeneratedNutritionPlan): CreateNutritionPlanDto => {
    const meals: Meal[] = plan.meals.map((meal, mealIndex) => ({
      name: meal.name,
      type: meal.type as MealType,
      orderIndex: mealIndex,
      foods: meal.foods.map(
        (food, foodIndex): Food => ({
          name: food.name,
          quantity: food.quantity,
          unit: food.unit,
          orderIndex: foodIndex,
        })
      ),
    }));

    return {
      title: plan.title,
      description: plan.description || plan.summary,
      targetCalories: plan.targetCalories,
      macros: {
        protein: plan.macros.protein,
        carbs: plan.macros.carbs,
        fats: plan.macros.fats,
      },
      clientId: selectedClient?.id, // Asignar cliente si fue seleccionado
      meals,
    };
  };

  /**
   * Type guard to determine if plan is a routine plan
   */
  const isRoutinePlan = (data: any): data is GeneratedRoutinePlan => {
    return 'days' in data;
  };

  /**
   * Saves the generated plan (either routine or nutrition)
   */
  const handleSavePlan = () => {
    if (!generateMutation.data?.data) return;

    const data = generateMutation.data.data;

    if (isRoutinePlan(data)) {
      const routineDto = convertToRoutineDto(data);
      saveRoutineMutation.mutate(routineDto);
    } else {
      const nutritionDto = convertToNutritionDto(data);
      saveNutritionMutation.mutate(nutritionDto);
    }
  };

  /**
   * Navigates to the appropriate page to view saved plans
   */
  const handleViewSaved = () => {
    if (isRoutinePlan(generateMutation.data?.data)) {
      navigate('/app/routines');
    } else {
      navigate('/app/nutrition');
    }
  };

  /**
   * Handles file upload with validation
   */
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const allowedTypes = [
        'application/pdf',
        'image/png',
        'image/jpeg',
        'image/jpg',
        'image/webp',
      ];
      if (!allowedTypes.includes(file.type)) {
        toast.warning('Solo se permiten archivos PDF e imágenes (PNG, JPG, WEBP)');
        return;
      }
      if (file.size > 10 * 1024 * 1024) {
        toast.warning('El archivo no puede superar los 10MB');
        return;
      }
      setSelectedFile(file);
    }
  };

  /**
   * Removes selected file
   */
  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  /**
   * Submits the form to generate AI plan
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsSaved(false);

    generateMutation.mutate({
      prompt: prompt.trim(),
      planType,
      file: selectedFile || undefined,
      clientId: selectedClient?.id,
      nutritionPace: planType === 'nutrition' ? nutritionPace : undefined,
      trainingGoal: planType === 'routine' ? trainingGoal : undefined,
    });
  };

  return (
    <AIChatForm
      prompt={prompt}
      planType={planType}
      selectedFile={selectedFile}
      selectedClient={selectedClient}
      nutritionPace={nutritionPace}
      trainingGoal={trainingGoal}
      fileInputRef={fileInputRef}
      isSaved={isSaved}
      onPromptChange={setPrompt}
      onPlanTypeChange={setPlanType}
      onFileChange={handleFileChange}
      onRemoveFile={handleRemoveFile}
      onClientSelect={setSelectedClient}
      onNutritionPaceChange={setNutritionPace}
      onTrainingGoalChange={setTrainingGoal}
      onSubmit={handleSubmit}
      onSavePlan={handleSavePlan}
      onViewSaved={handleViewSaved}
      generateMutation={generateMutation}
      isSaving={isSaving}
      saveError={
        saveRoutineMutation.error?.message ||
        saveNutritionMutation.error?.message
      }
      isRoutinePlan={isRoutinePlan}
    />
  );
}

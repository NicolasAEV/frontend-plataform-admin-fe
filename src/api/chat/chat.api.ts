import { apiClient } from '@/lib/api-client';

export interface GeneratedRoutinePlan {
  title: string;
  description: string;
  type: 'STRENGTH' | 'HYPERTROPHY' | 'ENDURANCE' | 'FLEXIBILITY' | 'MIXED';
  durationWeeks?: number;
  summary: string;
  days: Array<{
    dayName: string;
    exercises: Array<{
      name: string;
      sets: number;
      repsScheme: string;
      restSeconds?: number;
      notes?: string;
      muscleGroups?: string[];
    }>;
  }>;
}

export interface GeneratedNutritionPlan {
  title: string;
  description: string;
  targetCalories: number;
  macros: {
    protein: number;
    carbs: number;
    fats: number;
  };
  summary: string;
  meals: Array<{
    name: string;
    type: 'BREAKFAST' | 'LUNCH' | 'DINNER' | 'SNACK';
    foods: Array<{
      name: string;
      quantity: string;
      unit: string;
    }>;
  }>;
}

export type GeneratedPlan = GeneratedRoutinePlan | GeneratedNutritionPlan;

export interface GeneratePlanResponse {
  success: boolean;
  data: GeneratedPlan;
}

export type PlanType = 'routine' | 'nutrition';
export type NutritionPace = 'slow' | 'moderate' | 'intense';
export type TrainingGoal = 'volume' | 'definition' | 'maintenance' | 'recomposition';

export const generatePlan = async (
  prompt: string,
  planType: PlanType = 'routine',
  file?: File,
  clientId?: string,
  nutritionPace?: NutritionPace,
  trainingGoal?: TrainingGoal,
): Promise<GeneratePlanResponse> => {
  const formData = new FormData();
  formData.append('prompt', prompt);
  formData.append('planType', planType);

  if (file) {
    formData.append('file', file);
  }

  if (clientId) {
    formData.append('clientId', clientId);
  }

  if (nutritionPace && planType === 'nutrition') {
    formData.append('nutritionPace', nutritionPace);
  }

  if (trainingGoal && planType === 'routine') {
    formData.append('trainingGoal', trainingGoal);
  }

  const response = await apiClient.post<GeneratePlanResponse>('/chat/generate', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

export interface ModifyPlanRequest {
  planId: string;
  planType: PlanType;
  modificationPrompt: string;
}

export const modifyPlan = async ({
  planId,
  planType,
  modificationPrompt,
}: ModifyPlanRequest): Promise<GeneratePlanResponse> => {
  const response = await apiClient.post<GeneratePlanResponse>('/chat/modify', {
    planId,
    planType,
    modificationPrompt,
  });

  return response.data;
};

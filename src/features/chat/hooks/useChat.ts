import { useMutation } from '@tanstack/react-query';
import { ChatService } from '@/services/chat/chat.service';
import { PlanType, GeneratePlanResponse, ModifyPlanRequest, NutritionPace, TrainingGoal } from '@/api/chat/chat.api';

/**
 * Chat Hooks - React Query Integration Layer
 *
 * Responsibilities:
 * - React Query setup for AI chat operations
 * - Mutation management
 *
 * Does NOT handle:
 * - Business logic (delegated to ChatService)
 * - HTTP calls (delegated to API layer via Service)
 * - UI logic (handled by components)
 */

interface GeneratePlanVariables {
  prompt: string;
  planType: PlanType;
  file?: File;
  clientId?: string;
  nutritionPace?: NutritionPace;
  trainingGoal?: TrainingGoal;
}

export function useGeneratePlan() {
  return useMutation<GeneratePlanResponse, Error, GeneratePlanVariables>({
    mutationFn: ({ prompt, planType, file, clientId, nutritionPace, trainingGoal }) =>
      ChatService.generatePlan(prompt, planType, file, clientId, nutritionPace, trainingGoal),
  });
}

export function useModifyPlan() {
  return useMutation<GeneratePlanResponse, Error, ModifyPlanRequest>({
    mutationFn: (request) => ChatService.modifyPlan(request),
  });
}

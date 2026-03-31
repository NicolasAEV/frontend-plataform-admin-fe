import { z } from 'zod';
import { MealType, NutritionAssignmentStatus } from '@/types/api.types';

export const MacrosSchema = z.object({
  protein: z.number().min(0, 'Protein must be a positive number'),
  carbs: z.number().min(0, 'Carbs must be a positive number'),
  fats: z.number().min(0, 'Fats must be a positive number'),
});

export const FoodSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, 'Food name must be at least 2 characters'),
  quantity: z.string().min(1, 'Quantity is required'),
  unit: z.string().min(1, 'Unit is required'),
  calories: z.number().int().min(0).optional(),
  macros: MacrosSchema.optional(),
  preparationNotes: z.string().optional(),
  orderIndex: z.number().int().min(0).optional(),
});

export const MealSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, 'Meal name must be at least 2 characters'),
  type: z.nativeEnum(MealType),
  suggestedTime: z.string().optional(),
  orderIndex: z.number().int().min(0).optional(),
  notes: z.string().optional(),
  foods: z.array(FoodSchema).min(1, 'At least one food item is required'),
});

export const CreateNutritionPlanSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().optional(),
  targetCalories: z.number().int().positive('Target calories must be positive'),
  macros: MacrosSchema,
  dietaryRestrictions: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  clientId: z.string().optional(), // Si está presente, es un plan personalizado para ese cliente
  meals: z
    .array(MealSchema)
    .min(1, 'At least one meal is required'),
});

export const UpdateNutritionPlanSchema = z.object({
  title: z.string().min(5).optional(),
  description: z.string().optional(),
  targetCalories: z.number().int().positive().optional(),
  macros: MacrosSchema.optional(),
  dietaryRestrictions: z.array(z.string()).optional(),
  tags: z.array(z.string()).optional(),
  meals: z.array(MealSchema).optional(),
});

export const AssignNutritionPlanSchema = z.object({
  planId: z.string().uuid('Plan ID inválido'),
  clientId: z.string().uuid('Client ID inválido'),
  startDate: z.string().min(1, 'La fecha de inicio es requerida'),
  endDate: z.string().optional(),
  notes: z.string().optional(),
});

export const UpdateNutritionAssignmentSchema = z.object({
  status: z.nativeEnum(NutritionAssignmentStatus).optional(),
  endDate: z.string().optional(),
  notes: z.string().optional(),
});

export type Macros = z.infer<typeof MacrosSchema>;
export type Food = z.infer<typeof FoodSchema>;
export type Meal = z.infer<typeof MealSchema>;
export type CreateNutritionPlanDto = z.infer<typeof CreateNutritionPlanSchema>;
export type UpdateNutritionPlanDto = z.infer<typeof UpdateNutritionPlanSchema>;
export type AssignNutritionPlanDto = z.infer<typeof AssignNutritionPlanSchema>;
export type UpdateNutritionAssignmentDto = z.infer<typeof UpdateNutritionAssignmentSchema>;

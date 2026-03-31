import { z } from 'zod';
import { RoutineType, AssignmentStatus } from '@/types/api.types';

export const ExerciseSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(3, 'Exercise name must be at least 3 characters'),
  sets: z.number().int().positive('Sets must be a positive number'),
  repsScheme: z.string().min(1, 'Reps scheme is required'),
  weight: z.string().optional(),
  restSeconds: z.number().int().positive().optional(),
  notes: z.string().optional(),
  videoUrl: z.string().url().optional().or(z.literal('')),
  orderIndex: z.number().int().min(0).optional(),
  muscleGroups: z.array(z.string()).optional(),
});

export const CreateRoutineSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().optional(),
  type: z.nativeEnum(RoutineType),
  durationWeeks: z.number().int().positive().optional(),
  tags: z.array(z.string()).optional(),
  clientId: z.string().uuid().optional(), // Si está presente, es una rutina personalizada para ese cliente
  exercises: z
    .array(ExerciseSchema)
    .min(1, 'At least one exercise is required'),
});

export const UpdateRoutineSchema = z.object({
  title: z.string().min(5).optional(),
  description: z.string().optional(),
  durationWeeks: z.number().int().positive().optional(),
  tags: z.array(z.string()).optional(),
  exercises: z.array(ExerciseSchema).optional(),
});

export const AssignRoutineSchema = z.object({
  routineId: z.string().uuid('Routine ID inválido'),
  clientId: z.string().uuid('Client ID inválido'),
  startDate: z.string().min(1, 'La fecha de inicio es requerida'),
  endDate: z.string().optional(),
  notes: z.string().optional(),
  weeklyFrequency: z.number().int().min(1).max(7).optional(),
  recommendedDays: z.array(z.coerce.number().int().min(0).max(6)).optional(),
});

export const UpdateRoutineAssignmentSchema = z.object({
  status: z.nativeEnum(AssignmentStatus).optional(),
  endDate: z.string().optional(),
  notes: z.string().optional(),
});

export type Exercise = z.infer<typeof ExerciseSchema>;
export type CreateRoutineDto = z.infer<typeof CreateRoutineSchema>;
export type UpdateRoutineDto = z.infer<typeof UpdateRoutineSchema>;
export type AssignRoutineDto = z.infer<typeof AssignRoutineSchema>;
export type UpdateRoutineAssignmentDto = z.infer<typeof UpdateRoutineAssignmentSchema>;

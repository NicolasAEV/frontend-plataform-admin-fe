import { z } from 'zod';

export const CreateClientSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  dateOfBirth: z.string().optional(),
  height: z.number().positive().optional(),
  weight: z.number().positive().optional(),
  goals: z.string().optional(),
  medicalNotes: z.string().optional(),
});

export const UpdateClientSchema = CreateClientSchema.partial();

export const CreateProgressSchema = z.object({
  clientId: z.string().uuid(),
  recordDate: z.string(),
  weight: z.number().positive().optional(),
  bodyFatPercentage: z.number().min(0).max(100).optional(),
  muscleMass: z.number().positive().optional(),
  measurements: z
    .object({
      chest: z.number().positive().optional(),
      biceps: z.number().positive().optional(),
      waist: z.number().positive().optional(),
      hips: z.number().positive().optional(),
      quads: z.number().positive().optional(),
      calves: z.number().positive().optional(),
    })
    .optional(),
  notes: z.string().optional(),
  photos: z.array(z.string()).optional(),
});

export type CreateClientDto = z.infer<typeof CreateClientSchema>;
export type UpdateClientDto = z.infer<typeof UpdateClientSchema>;
export type CreateProgressDto = z.infer<typeof CreateProgressSchema>;

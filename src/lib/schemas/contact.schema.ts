import { z } from 'zod';

export const ContactFormSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  email: z.string().min(1, 'Email requerido').refine(
    (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
    { message: 'Email inválido' }
  ),
  phone: z.string().min(10, 'Teléfono inválido').optional().or(z.literal('')),
  company: z.string().optional(),
  plan: z.enum(['Starter', 'Professional', 'Business', 'No estoy seguro']),
  message: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres'),
});

export type ContactFormData = z.infer<typeof ContactFormSchema>;

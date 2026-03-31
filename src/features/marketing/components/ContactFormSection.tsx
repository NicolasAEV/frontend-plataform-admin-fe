import { UseFormReturn } from 'react-hook-form';
import { ContactFormData } from '@/lib/schemas/contact.schema';
import { MarketingButton } from '@/components/marketing/MarketingButton';
import {
  MarketingCard,
  MarketingCardContent,
  MarketingCardDescription,
  MarketingCardHeader,
  MarketingCardTitle,
} from '@/components/marketing/MarketingCard';
import { MarketingInput } from '@/components/marketing/MarketingInput';
import { MarketingLabel } from '@/components/marketing/MarketingLabel';
import { MarketingTextarea } from '@/components/marketing/MarketingTextarea';
import { CheckCircle } from 'lucide-react';

/**
 * Contact Form Section - Presentational Component
 *
 * Responsibilities:
 * - Render contact form UI
 * - Display form fields and validation errors
 * - Show success message
 * - Trigger form submission callback
 *
 * Does NOT handle:
 * - Form state management (receives form from container)
 * - Form validation logic (handled by Zod schema)
 * - Submission logic (receives callback)
 */

interface ContactFormSectionProps {
  form: UseFormReturn<ContactFormData>;
  onSubmit: (data: ContactFormData) => void;
  isSubmitted: boolean;
  isSubmitting: boolean;
}

export function ContactFormSection({
  form,
  onSubmit,
  isSubmitted,
  isSubmitting,
}: ContactFormSectionProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  return (
    <div>
      <MarketingCard className="border-2 border-slate-200">
        <MarketingCardHeader>
          <MarketingCardTitle className="text-2xl">Solicitar Demo o Información</MarketingCardTitle>
          <MarketingCardDescription className="text-base">
            Completa el formulario y te contactaremos en menos de 24 horas
          </MarketingCardDescription>
        </MarketingCardHeader>
        <MarketingCardContent>
          {isSubmitted && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-green-900">¡Mensaje enviado!</p>
                <p className="text-sm text-green-700">Te contactaremos pronto.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Name */}
            <div className="space-y-2">
              <MarketingLabel htmlFor="name">
                Nombre completo <span className="text-red-500">*</span>
              </MarketingLabel>
              <MarketingInput
                id="name"
                type="text"
                placeholder="Juan Pérez"
                {...register('name')}
                className={errors.name ? 'border-red-500 focus-visible:ring-red-500' : ''}
              />
              {errors.name && <p className="text-sm text-red-600">{errors.name.message}</p>}
            </div>

            {/* Email */}
            <div className="space-y-2">
              <MarketingLabel htmlFor="email">
                Email <span className="text-red-500">*</span>
              </MarketingLabel>
              <MarketingInput
                id="email"
                type="email"
                placeholder="juan@ejemplo.com"
                {...register('email')}
                className={errors.email ? 'border-red-500 focus-visible:ring-red-500' : ''}
              />
              {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <MarketingLabel htmlFor="phone">Teléfono</MarketingLabel>
              <MarketingInput
                id="phone"
                type="tel"
                placeholder="+34 600 123 456"
                {...register('phone')}
                className={errors.phone ? 'border-red-500 focus-visible:ring-red-500' : ''}
              />
              {errors.phone && <p className="text-sm text-red-600">{errors.phone.message}</p>}
            </div>

            {/* Company */}
            <div className="space-y-2">
              <MarketingLabel htmlFor="company">Empresa / Gimnasio</MarketingLabel>
              <MarketingInput
                id="company"
                type="text"
                placeholder="Mi Gimnasio"
                {...register('company')}
              />
            </div>

            {/* Plan */}
            <div className="space-y-2">
              <MarketingLabel htmlFor="plan">
                Plan de interés <span className="text-red-500">*</span>
              </MarketingLabel>
              <select
                id="plan"
                {...register('plan')}
                className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:border-transparent transition-all"
              >
                <option value="No estoy seguro">No estoy seguro</option>
                <option value="Starter">Starter - $29/mes</option>
                <option value="Professional">Professional - $69/mes</option>
                <option value="Business">Business - $149/mes</option>
              </select>
            </div>

            {/* Message */}
            <div className="space-y-2">
              <MarketingLabel htmlFor="message">
                Mensaje <span className="text-red-500">*</span>
              </MarketingLabel>
              <MarketingTextarea
                id="message"
                placeholder="Cuéntanos sobre tu negocio y cómo podemos ayudarte..."
                rows={5}
                {...register('message')}
                className={errors.message ? 'border-red-500 focus-visible:ring-red-500' : ''}
              />
              {errors.message && <p className="text-sm text-red-600">{errors.message.message}</p>}
            </div>

            <MarketingButton type="submit" size="lg" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? 'Enviando...' : 'Enviar Solicitud'}
            </MarketingButton>
          </form>
        </MarketingCardContent>
      </MarketingCard>
    </div>
  );
}

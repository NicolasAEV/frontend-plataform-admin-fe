import { UseFormReturn } from 'react-hook-form';
import { ContactFormData } from '@/lib/schemas/contact.schema';
import { ContactFormSection } from './ContactFormSection';
import { ContactInfoSection } from './ContactInfoSection';

/**
 * Contact Page View - Presentational Component
 *
 * Responsibilities:
 * - Render page layout and structure
 * - Display hero section
 * - Compose child components (ContactForm, ContactInfo)
 *
 * Does NOT handle:
 * - Form state management
 * - Form submission logic
 * - Business logic
 */

interface ContactPageViewProps {
  form: UseFormReturn<ContactFormData>;
  onSubmit: (data: ContactFormData) => void;
  isSubmitted: boolean;
  isSubmitting: boolean;
}

export function ContactPageView({
  form,
  onSubmit,
  isSubmitted,
  isSubmitting,
}: ContactPageViewProps) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">Hablemos de tu negocio</h1>
          <p className="text-xl text-slate-200 max-w-3xl mx-auto">
            Estamos aquí para ayudarte a hacer crecer tu negocio de coaching fitness
          </p>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <ContactFormSection
              form={form}
              onSubmit={onSubmit}
              isSubmitted={isSubmitted}
              isSubmitting={isSubmitting}
            />
            <ContactInfoSection />
          </div>
        </div>
      </section>
    </div>
  );
}

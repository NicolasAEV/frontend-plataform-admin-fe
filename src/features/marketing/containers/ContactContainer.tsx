import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ContactFormSchema, ContactFormData } from '@/lib/schemas/contact.schema';
import { ContactPageView } from '../components/ContactPageView';

/**
 * Contact Container - Smart Component
 *
 * Responsibilities:
 * - Manage form state with React Hook Form
 * - Handle form submission logic
 * - Manage success message state
 * - Handle form reset after submission
 * - Pass data and handlers to presentational component
 *
 * Does NOT handle:
 * - UI rendering (delegated to ContactPageView)
 * - Form validation schemas (in Zod schema)
 * - Direct DOM manipulation
 */
export function ContactContainer() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(ContactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      plan: 'No estoy seguro',
      message: '',
    },
  });

  /**
   * Handles form submission
   * Currently simulates API call - can be replaced with actual API call
   */
  const onSubmit = async (data: ContactFormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitted(true);
    form.reset();

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <ContactPageView
      form={form}
      onSubmit={onSubmit}
      isSubmitted={isSubmitted}
      isSubmitting={form.formState.isSubmitting}
    />
  );
}

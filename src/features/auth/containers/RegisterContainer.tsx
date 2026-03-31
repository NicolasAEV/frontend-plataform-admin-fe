import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { RegisterSchema, RegisterDto } from '@/lib/schemas/auth.schema';
import { useRegister } from '../hooks/useAuth';
import { UserRole } from '@/types/api.types';
import { RegisterForm } from '../components/RegisterForm';

/**
 * Register Container - Smart Component
 *
 * Responsibilities:
 * - Fetch/manage registration data via useRegister hook
 * - Handle form state with React Hook Form
 * - Set default values (role)
 * - Pass data and handlers to presentational component
 *
 * Does NOT handle:
 * - UI rendering (delegated to RegisterForm)
 * - Business logic (delegated to AuthService via useRegister)
 */
export function RegisterContainer() {
  const registerMutation = useRegister();

  const form = useForm<RegisterDto>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      role: UserRole.COACH,
    },
  });

  const onSubmit = (data: RegisterDto) => {
    registerMutation.mutate(data);
  };

  return (
    <RegisterForm
      form={form}
      onSubmit={onSubmit}
      isLoading={registerMutation.isPending}
      error={registerMutation.isError}
      errorMessage={registerMutation.error?.message}
    />
  );
}

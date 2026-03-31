import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoginSchema, LoginDto } from '@/lib/schemas/auth.schema';
import { useLogin } from '../hooks/useAuth';
import { useSearchParams } from 'react-router-dom';
import { LoginForm } from '../components/LoginForm';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

/**
 * Login Container - Smart Component
 *
 * Responsibilities:
 * - Fetch/manage authentication data via useLogin hook
 * - Handle form state with React Hook Form
 * - Handle Facebook OAuth redirection logic
 * - Manage password visibility state
 * - Handle URL search params for error messages
 * - Pass data and handlers to presentational component
 *
 * Does NOT handle:
 * - UI rendering (delegated to LoginForm)
 * - Business logic (delegated to AuthService via useLogin)
 */
export function LoginContainer() {
  const loginMutation = useLogin();
  const [searchParams] = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<LoginDto>({
    resolver: zodResolver(LoginSchema),
  });

  const handleFacebookLogin = () => {
    globalThis.location.href = `${API_URL}/auth/facebook`;
  };

  const onSubmit = (data: LoginDto) => {
    loginMutation.mutate(data);
  };

  const facebookError = searchParams.get('error') === 'facebook_failed';

  return (
    <LoginForm
      form={form}
      onSubmit={onSubmit}
      onFacebookLogin={handleFacebookLogin}
      isLoading={loginMutation.isPending}
      error={loginMutation.isError}
      facebookError={facebookError}
      showPassword={showPassword}
      onTogglePassword={() => setShowPassword((s) => !s)}
    />
  );
}

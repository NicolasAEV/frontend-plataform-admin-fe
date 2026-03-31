import { UseFormReturn } from 'react-hook-form';
import { LoginDto } from '@/lib/schemas/auth.schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Dumbbell, ArrowLeft, Eye, EyeOff } from 'lucide-react';

/**
 * Login Form - Presentational Component
 *
 * Responsibilities:
 * - Render login UI (form, inputs, buttons, error messages)
 * - Display loading states
 * - Handle user interactions (trigger callbacks)
 *
 * Does NOT handle:
 * - Data fetching or mutations
 * - Form state management (receives form from container)
 * - Business logic or validations
 * - Navigation logic
 */

interface LoginFormProps {
  form: UseFormReturn<LoginDto>;
  onSubmit: (data: LoginDto) => void;
  onFacebookLogin: () => void;
  isLoading: boolean;
  error: boolean;
  facebookError: boolean;
  showPassword: boolean;
  onTogglePassword: () => void;
}

export function LoginForm({
  form,
  onSubmit,
  onFacebookLogin,
  isLoading,
  error,
  facebookError,
  showPassword,
  onTogglePassword,
}: LoginFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 p-4 relative overflow-hidden">
      {/* Back to Landing */}
      <Link
        to="/"
        className="absolute top-6 left-6 z-20 flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
      >
        <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
        <span className="font-medium">Volver al inicio</span>
      </Link>

      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-slate-700 rounded-full mix-blend-lighten filter blur-3xl opacity-5"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500 rounded-full mix-blend-lighten filter blur-3xl opacity-5"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(71,85,105,0.3),transparent_70%)]"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <Card className="shadow-2xl backdrop-blur-xl bg-slate-900/70">
          <CardHeader className="space-y-6 pb-8">
            <div className="flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-orange-500 rounded-2xl blur-xl opacity-50"></div>
                <div className="relative bg-linear-to-br from-orange-500 to-orange-600 p-4 rounded-2xl shadow-2xl shadow-orange-500/40">
                  <Dumbbell className="h-10 w-10 text-white" />
                </div>
              </div>
            </div>
            <div className="text-center space-y-2">
              <CardTitle className="text-3xl font-bold text-white">Bienvenido de nuevo</CardTitle>
              <CardDescription className="text-base text-slate-300">
                Inicia sesión para continuar con tu coaching
              </CardDescription>
            </div>
          </CardHeader>

          <form onSubmit={handleSubmit(onSubmit)}>
            <CardContent className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-300 font-medium">
                  Correo Electrónico
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="coach@ejemplo.com"
                  className="h-11"
                  {...register('email')}
                />
                {errors.email && (
                  <p className="text-sm text-red-400 flex items-center gap-1">
                    <span className="text-xs">⚠️</span> {errors.email.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-slate-300 font-medium">
                    Contraseña
                  </Label>
                  <button
                    type="button"
                    className="text-xs text-orange-400 hover:text-orange-300 font-medium hover:underline"
                  >
                    ¿Olvidaste tu contraseña?
                  </button>
                </div>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    className="h-11 pr-10"
                    {...register('password')}
                  />
                  <button
                    type="button"
                    onClick={onTogglePassword}
                    aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 focus:outline-none"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm text-red-400 flex items-center gap-1">
                    <span className="text-xs">⚠️</span> {errors.password.message}
                  </p>
                )}
              </div>

              {error && (
                <div className="bg-red-500/10 border-0 text-red-400 text-sm p-4 rounded-xl flex items-start gap-2 backdrop-blur-sm">
                  <span className="text-base">⚠️</span>
                  <span>Usuario o Contraseña incorrectos</span>
                </div>
              )}

              {facebookError && (
                <div className="bg-red-500/10 border-0 text-red-400 text-sm p-4 rounded-xl flex items-start gap-2 backdrop-blur-sm">
                  <span className="text-base">⚠️</span>
                  <span>Error al iniciar sesión con Facebook. Por favor, intenta de nuevo.</span>
                </div>
              )}
            </CardContent>

            <CardFooter className="flex flex-col gap-4 pt-2">
              <Button
                type="submit"
                size="lg"
                className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white shadow-xl shadow-orange-500/40 hover:shadow-orange-500/60 transition-all duration-300 font-semibold text-base"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    <span>Iniciando sesión...</span>
                  </span>
                ) : (
                  'Iniciar Sesión'
                )}
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full h-px bg-linear-to-r from-transparent via-slate-600/40 to-transparent"></span>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className=" px-2 text-slate-400">o continúa con</span>
                </div>
              </div>

              <Button
                type="button"
                variant="outline"
                size="lg"
                className="w-full h-12 bg-[#1877F2] hover:bg-[#166FE5] border-0 text-white font-semibold text-base flex items-center justify-center gap-3"
                onClick={onFacebookLogin}
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Continuar con Facebook
              </Button>

              <p className="text-sm text-center text-slate-300">
                ¿No tienes cuenta?{' '}
                <Link
                  to="/register"
                  className="text-orange-400 hover:text-orange-300 font-semibold hover:underline transition-colors"
                >
                  Regístrate aquí
                </Link>
              </p>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}

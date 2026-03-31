import { UseFormReturn } from 'react-hook-form';
import { RegisterDto } from '@/lib/schemas/auth.schema';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Dumbbell, ArrowLeft } from 'lucide-react';

/**
 * Register Form - Presentational Component
 *
 * Responsibilities:
 * - Render registration UI (form, inputs, buttons, error messages)
 * - Display loading states
 * - Handle user interactions (trigger callbacks)
 *
 * Does NOT handle:
 * - Data fetching or mutations
 * - Form state management (receives form from container)
 * - Business logic or validations
 * - Navigation logic
 */

interface RegisterFormProps {
  form: UseFormReturn<RegisterDto>;
  onSubmit: (data: RegisterDto) => void;
  isLoading: boolean;
  error: boolean;
  errorMessage?: string;
}

export function RegisterForm({ form, onSubmit, isLoading, error, errorMessage }: RegisterFormProps) {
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
              <CardTitle className="text-3xl font-bold text-white">Comienza hoy</CardTitle>
              <CardDescription className="text-base text-slate-300">
                Crea tu cuenta y transforma tu negocio fitness
              </CardDescription>
            </div>
          </CardHeader>

          <form onSubmit={handleSubmit(onSubmit)}>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-slate-300 font-medium">
                    Nombre
                  </Label>
                  <Input id="firstName" placeholder="Juan" className="h-11" {...register('firstName')} />
                  {errors.firstName && (
                    <p className="text-sm text-red-400 flex items-center gap-1">
                      <span className="text-xs">⚠️</span> {errors.firstName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-slate-300 font-medium">
                    Apellido
                  </Label>
                  <Input id="lastName" placeholder="Pérez" className="h-11" {...register('lastName')} />
                  {errors.lastName && (
                    <p className="text-sm text-red-400 flex items-center gap-1">
                      <span className="text-xs">⚠️</span> {errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>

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
                <Label htmlFor="password" className="text-slate-300 font-medium">
                  Contraseña
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Mínimo 8 caracteres"
                  className="h-11"
                  {...register('password')}
                />
                {errors.password && (
                  <p className="text-sm text-red-400 flex items-center gap-1">
                    <span className="text-xs">⚠️</span> {errors.password.message}
                  </p>
                )}
                <p className="text-xs text-slate-400 flex items-center gap-1.5">
                  <span>🔒</span> Usa letras, números y caracteres especiales para mayor seguridad
                </p>
              </div>

              {error && (
                <div className="bg-red-500/10 border-0 text-red-400 text-sm p-4 rounded-xl flex items-start gap-2 backdrop-blur-sm">
                  <span className="text-base">⚠️</span>
                  <span>{errorMessage || 'Error al crear la cuenta. Intenta de nuevo.'}</span>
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
                    <span>Creando cuenta...</span>
                  </span>
                ) : (
                  'Crear Cuenta'
                )}
              </Button>

              <p className="text-xs text-center text-slate-400 px-4">
                Al registrarte aceptas nuestros Términos de Servicio y Política de Privacidad
              </p>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full h-px bg-linear-to-r from-transparent via-slate-600/40 to-transparent"></span>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className=" px-2 text-slate-400">o</span>
                </div>
              </div>

              <p className="text-sm text-center text-slate-300">
                ¿Ya tienes cuenta?{' '}
                <Link
                  to="/login"
                  className="text-orange-400 hover:text-orange-300 font-semibold hover:underline transition-colors"
                >
                  Inicia sesión aquí
                </Link>
              </p>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}

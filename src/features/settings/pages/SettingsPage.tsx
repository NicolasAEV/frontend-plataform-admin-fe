import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useProfile, useChangePassword, useLogout } from '@/hooks/useAuth';
import { ChangePasswordSchema, ChangePasswordDto } from '@/lib/schemas/auth.schema';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { User, Lock, Mail, Shield, CheckCircle, AlertCircle, LogOut, Eye, EyeOff } from 'lucide-react';

export function SettingsPage() {
  const { data: profile, isLoading } = useProfile();
  const changePasswordMutation = useChangePassword();
  const logoutMutation = useLogout();
  const [showSuccess, setShowSuccess] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ChangePasswordDto>({
    resolver: zodResolver(ChangePasswordSchema),
  });

  const onSubmit = (data: ChangePasswordDto) => {
    changePasswordMutation.mutate(data, {
      onSuccess: () => {
        setShowSuccess(true);
        reset();
        setTimeout(() => setShowSuccess(false), 5000);
      },
    });
  };

  if (isLoading) {
    return (
      <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center py-12">
          <p className="text-slate-300">Cargando...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Configuración</h1>
          <p className="text-slate-300 mt-2">Gestiona tu perfil y seguridad</p>
        </div>

        {/* Profile Info Card */}
        <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl hover:shadow-orange-500/10 transition-all duration-300">
          <CardHeader className="relative pb-6">
            <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-linear-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30">
                <User className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-white">Información del Perfil</CardTitle>
                <CardDescription className="text-slate-400">Tu información de cuenta</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-700/30 rounded-xl">
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
                  <User className="h-4 w-4" />
                  Nombre completo
                </div>
                <p className="text-white font-medium">
                  {profile?.firstName} {profile?.lastName}
                </p>
              </div>
              <div className="p-4 bg-slate-700/30 rounded-xl">
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
                  <Mail className="h-4 w-4" />
                  Email
                </div>
                <p className="text-white font-medium">{profile?.email}</p>
              </div>
              <div className="p-4 bg-slate-700/30 rounded-xl">
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
                  <Shield className="h-4 w-4" />
                  Rol
                </div>
                <Badge className="bg-linear-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30">
                  {profile?.role}
                </Badge>
              </div>
              <div className="p-4 bg-slate-700/30 rounded-xl">
                <div className="flex items-center gap-2 text-slate-400 text-sm mb-1">
                  Estado
                </div>
                <Badge className={profile?.isActive 
                  ? 'bg-linear-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/30' 
                  : 'bg-slate-700 text-slate-300'
                }>
                  {profile?.isActive ? 'Activo' : 'Inactivo'}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Change Password Card */}
        <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl hover:shadow-purple-500/10 transition-all duration-300">
          <CardHeader className="relative pb-6">
            <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-linear-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
                <Lock className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-white">Cambiar Contraseña</CardTitle>
                <CardDescription className="text-slate-400">Actualiza tu contraseña de acceso</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {showSuccess && (
              <div className="mb-6 p-4 bg-green-500/20 border border-green-500/30 rounded-xl flex items-center gap-3">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <p className="text-green-300">¡Contraseña actualizada correctamente!</p>
              </div>
            )}

            {changePasswordMutation.isError && (
              <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-xl flex items-center gap-3">
                <AlertCircle className="h-5 w-5 text-red-400" />
                <p className="text-red-300">
                  {changePasswordMutation.error?.message || 'La contraseña actual es incorrecta'}
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="currentPassword" className="text-slate-300">
                  Contraseña Actual
                </Label>
                <div className="relative">
                  <Input
                    id="currentPassword"
                    type={showCurrentPassword ? 'text' : 'password'}
                    {...register('currentPassword')}
                    className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-purple-500/50 pr-10"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    {showCurrentPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.currentPassword && (
                  <p className="text-sm text-red-400">{errors.currentPassword.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="newPassword" className="text-slate-300">
                  Nueva Contraseña
                </Label>
                <div className="relative">
                  <Input
                    id="newPassword"
                    type={showNewPassword ? 'text' : 'password'}
                    {...register('newPassword')}
                    className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-purple-500/50 pr-10"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewPassword(!showNewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.newPassword && (
                  <p className="text-sm text-red-400">{errors.newPassword.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-slate-300">
                  Confirmar Nueva Contraseña
                </Label>
                <div className="relative">
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    {...register('confirmPassword')}
                    className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-purple-500/50 pr-10"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-sm text-red-400">{errors.confirmPassword.message}</p>
                )}
              </div>

              <div className="pt-4">
                <Button
                  type="submit"
                  disabled={changePasswordMutation.isPending}
                  className="bg-linear-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-lg shadow-purple-500/40"
                >
                  {changePasswordMutation.isPending ? 'Actualizando...' : 'Cambiar Contraseña'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Logout Card */}
        <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl hover:shadow-red-500/10 transition-all duration-300">
          <CardHeader className="relative pb-6">
            <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-linear-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-red-500/30">
                <LogOut className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-white">Cerrar Sesión</CardTitle>
                <CardDescription className="text-slate-400">Salir de tu cuenta</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-slate-300 mb-4">
              Al cerrar sesión, deberás volver a iniciar sesión para acceder a tu cuenta.
            </p>
            <Button
              onClick={() => logoutMutation.mutate()}
              disabled={logoutMutation.isPending}
              variant="outline"
              className="border-red-500/50 text-red-400 hover:bg-red-500/20 hover:text-red-300 hover:border-red-500"
            >
              <LogOut className="h-4 w-4 mr-2" />
              {logoutMutation.isPending ? 'Cerrando...' : 'Cerrar Sesión'}
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

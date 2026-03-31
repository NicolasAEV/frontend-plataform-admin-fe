import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useRoutine, useDeleteRoutine } from '../hooks/useRoutines';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Dumbbell, Calendar, Edit, Trash2, Sparkles } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { useToast } from '@/contexts/ToastContext';
import { ModifyPlanDialog } from '@/features/chat/components/ModifyPlanDialog';

export function RoutineDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: routine, isLoading, refetch } = useRoutine(id!);
  const deleteMutation = useDeleteRoutine();
  const toast = useToast();
  const [modifyDialogOpen, setModifyDialogOpen] = useState(false);

  const handleDelete = async () => {
    const confirmed = await toast.confirm({
      title: 'Eliminar Rutina',
      message: '¿Estás seguro de que deseas eliminar esta rutina? Esta acción no se puede deshacer.',
      confirmLabel: 'Eliminar',
      cancelLabel: 'Cancelar',
      variant: 'danger',
    });
    if (confirmed) {
      deleteMutation.mutate(id!, {
        onSuccess: () => {
          navigate('/app/routines');
        },
      });
    }
  };

  if (isLoading) {
    return (
      <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center py-12">
          <p className="text-slate-300">Cargando rutina...</p>
        </div>
      </section>
    );
  }

  if (!routine) {
    return (
      <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center py-12">
          <p className="text-slate-300">Rutina no encontrada</p>
          <Link to="/app/routines">
            <Button variant="outline" className="mt-4 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-green-500">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver a Rutinas
            </Button>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link to="/app/routines">
            <Button variant="outline" size="icon" className="border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-green-500">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight text-white">
                {routine.title}
              </h1>
              <Badge
                variant={routine.isArchived ? 'secondary' : 'default'}
                className={routine.isArchived ? 'bg-slate-700 text-slate-300' : 'bg-linear-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/30'}
              >
                {routine.isArchived ? 'Archivada' : 'Activa'}
              </Badge>
            </div>
            <p className="text-slate-300 mt-1">Detalles de la rutina de entrenamiento</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => setModifyDialogOpen(true)}
              className="border-orange-600/50 text-orange-400 hover:bg-orange-500/10 hover:text-orange-300 hover:border-orange-500"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Modificar con IA
            </Button>
            <Link to={`/app/routines/${id}/edit`}>
              <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-green-500">
                <Edit className="h-4 w-4 mr-2" />
                Editar
              </Button>
            </Link>
            <Button
              variant="outline"
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              className="border-slate-600 text-red-400 hover:bg-red-500/10 hover:text-red-300 hover:border-red-500"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              {deleteMutation.isPending ? 'Eliminando...' : 'Eliminar'}
            </Button>
          </div>
        </div>

        {/* Overview */}
        <Card className="hover:shadow-green-500/20 transition-all duration-300">
          <CardHeader className="relative pb-6">
            <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
            <CardTitle>Información General</CardTitle>
            <CardDescription>Resumen de la rutina</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {routine.description && (
              <div className="p-4 bg-slate-700/30 rounded-xl">
                <p className="text-sm font-semibold text-slate-300 mb-2">Descripción</p>
                <p className="text-base text-white leading-relaxed">{routine.description}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300">
                <div className="w-12 h-12 bg-linear-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30 shrink-0">
                  <Dumbbell className="h-6 w-6 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-300 mb-0.5">Total de Ejercicios</p>
                  <p className="text-2xl font-bold text-white">{routine.exercises?.length ?? 0}</p>
                </div>
              </div>

              {routine.durationWeeks && (
                <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300">
                  <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 shrink-0">
                    <Calendar className="h-6 w-6 text-white" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-slate-300 mb-0.5">Duración</p>
                    <p className="text-2xl font-bold text-white">{routine.durationWeeks} semanas</p>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 relative">
              <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
              <p className="text-xs text-slate-400 text-center">
                Creada el {formatDate(routine.createdAt)}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Exercises */}
        <Card className="hover:shadow-orange-500/20 transition-all duration-300">
          <CardHeader className="relative pb-6">
            <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
            <CardTitle>Ejercicios</CardTitle>
            <CardDescription>Lista completa de ejercicios de la rutina</CardDescription>
          </CardHeader>
          <CardContent>
            {routine.exercises && routine.exercises.length > 0 ? (
              <div className="space-y-4">
                {routine.exercises
                  .sort((a, b) => a.orderIndex - b.orderIndex)
                  .map((exercise, index, array) => (
                    <div
                      key={exercise.id}
                      className="relative p-5 bg-slate-700/30 rounded-xl hover:bg-slate-700/50 transition-all duration-300"
                    >
                      {index < array.length - 1 && (
                        <div className="absolute bottom-0 left-5 right-5 h-px bg-linear-to-r from-transparent via-slate-600/20 to-transparent"></div>
                      )}
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center border border-green-500/30">
                          <span className="text-lg font-bold text-green-400">{index + 1}</span>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-lg font-semibold text-white mb-3">{exercise.name}</h4>
                          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                            <div className="p-3 bg-slate-800/50 rounded-lg">
                              <p className="text-xs text-slate-400 mb-1">Series</p>
                              <p className="text-base font-semibold text-white">{exercise.sets}</p>
                            </div>
                            <div className="p-3 bg-slate-800/50 rounded-lg">
                              <p className="text-xs text-slate-400 mb-1">Repeticiones</p>
                              <p className="text-base font-semibold text-white">{exercise.repsScheme}</p>
                            </div>
                            {exercise.weight && (
                              <div className="p-3 bg-slate-800/50 rounded-lg">
                                <p className="text-xs text-slate-400 mb-1">Peso</p>
                                <p className="text-base font-semibold text-white">{exercise.weight}</p>
                              </div>
                            )}
                            {exercise.restSeconds && (
                              <div className="p-3 bg-slate-800/50 rounded-lg">
                                <p className="text-xs text-slate-400 mb-1">Descanso</p>
                                <p className="text-base font-semibold text-white">{exercise.restSeconds}s</p>
                              </div>
                            )}
                          </div>
                          {exercise.notes && (
                            <div className="mt-3 p-3 bg-slate-800/30 rounded-lg border-l-4 border-green-500">
                              <p className="text-sm text-slate-300 italic">{exercise.notes}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-slate-700/20 rounded-xl border-2 border-dashed border-slate-600/30">
                <Dumbbell className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <p className="text-sm text-slate-400">No hay ejercicios definidos en esta rutina</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Modify Plan Dialog */}
      <ModifyPlanDialog
        open={modifyDialogOpen}
        onOpenChange={setModifyDialogOpen}
        planId={id!}
        planType="routine"
        planTitle={routine.title}
        onSuccess={() => refetch()}
      />
    </section>
  );
}

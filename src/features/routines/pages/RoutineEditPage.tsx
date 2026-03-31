import { useParams, useNavigate, Link } from 'react-router-dom';
import { useRoutine, useUpdateRoutine } from '../hooks/useRoutines';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ArrowLeft, Plus, Trash2, Save } from 'lucide-react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { UpdateRoutineSchema, UpdateRoutineDto } from '@/lib/schemas/routine.schema';
import { useEffect } from 'react';

export function RoutineEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: routine, isLoading } = useRoutine(id!);
  const updateMutation = useUpdateRoutine();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm<UpdateRoutineDto>({
    resolver: zodResolver(UpdateRoutineSchema),
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'exercises',
  });

  // Load routine data into form when it's available
  useEffect(() => {
    if (routine) {
      reset({
        title: routine.title,
        description: routine.description,
        durationWeeks: routine.durationWeeks,
        exercises: routine.exercises?.map((exercise) => ({
          name: exercise.name,
          sets: exercise.sets,
          repsScheme: exercise.repsScheme,
          restSeconds: exercise.restSeconds,
          notes: exercise.notes,
          orderIndex: exercise.orderIndex,
        })) || [],
      });
    }
  }, [routine, reset]);

  const onSubmit = (formData: UpdateRoutineDto) => {
    updateMutation.mutate(
      { id: id!, data: formData },
      {
        onSuccess: () => {
          navigate(`/app/routines/${id}`);
        },
      }
    );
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
          <Link to={`/app/routines/${id}`}>
            <Button variant="outline" size="icon" className="border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-green-500">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight text-white">Editar Rutina</h1>
            <p className="text-slate-300 mt-1">Actualiza la información de la rutina</p>
          </div>
        </div>

        {/* Edit Form */}
        <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl">
          <CardHeader>
            <CardTitle className="text-white text-xl">Información de la Rutina</CardTitle>
            <CardDescription className="text-slate-300">Modifica los detalles de la rutina de entrenamiento</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-slate-300">Título de la Rutina</Label>
                  <Input
                    id="title"
                    placeholder="ej. Fuerza Tren Superior"
                    className="bg-slate-700/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-green-500/50"
                    {...register('title')}
                  />
                  {errors.title && (
                    <p className="text-sm text-red-400">{errors.title.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="durationWeeks" className="text-slate-300">Duración (semanas)</Label>
                  <Input
                    id="durationWeeks"
                    type="number"
                    className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-green-500/50"
                    {...register('durationWeeks', { valueAsNumber: true })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-slate-300">Descripción</Label>
                <Textarea
                  id="description"
                  placeholder="Describe los objetivos y enfoque de la rutina..."
                  className="bg-slate-700/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-green-500/50"
                  {...register('description')}
                />
              </div>

              {/* Exercises */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-lg text-white">Ejercicios</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="border-0 bg-green-500/10 text-green-400 hover:bg-green-500/20 hover:shadow-lg hover:shadow-green-500/20"
                    onClick={() =>
                      append({
                        name: '',
                        sets: 3,
                        repsScheme: '',
                        orderIndex: fields.length,
                      })
                    }
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Añadir Ejercicio
                  </Button>
                </div>

                {fields.map((field, index) => (
                  <Card key={field.id} className="bg-slate-700/30 shadow-lg">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="space-y-2">
                            <Label className="text-slate-300">Nombre del Ejercicio</Label>
                            <Input
                              placeholder="ej. Press de Banca"
                              className="bg-slate-600/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-green-500/50"
                              {...register(`exercises.${index}.name`)}
                            />
                            {errors.exercises?.[index]?.name && (
                              <p className="text-sm text-red-400">
                                {errors.exercises[index]?.name?.message}
                              </p>
                            )}
                          </div>

                          <div className="space-y-2">
                            <Label className="text-slate-300">Series</Label>
                            <Input
                              type="number"
                              className="bg-slate-600/50 border-0 text-white focus:ring-2 focus:ring-green-500/50"
                              {...register(`exercises.${index}.sets`, {
                                valueAsNumber: true,
                              })}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label className="text-slate-300">Rango de Reps</Label>
                            <Input
                              placeholder="ej. 8-10"
                              className="bg-slate-600/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-green-500/50"
                              {...register(`exercises.${index}.repsScheme`)}
                            />
                          </div>

                          <div className="space-y-2">
                            <Label className="text-slate-300">Descanso (segundos)</Label>
                            <Input
                              type="number"
                              className="bg-slate-600/50 border-0 text-white focus:ring-2 focus:ring-green-500/50"
                              {...register(`exercises.${index}.restSeconds`, {
                                valueAsNumber: true,
                              })}
                            />
                          </div>

                          <div className="space-y-2 md:col-span-1">
                            <Label className="text-slate-300">Notas</Label>
                            <Input
                              placeholder="Notas del ejercicio"
                              className="bg-slate-600/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-green-500/50"
                              {...register(`exercises.${index}.notes`)}
                            />
                          </div>
                        </div>

                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                          onClick={() => remove(index)}
                          disabled={fields.length === 1}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="flex gap-3 justify-end">
                <Link to={`/app/routines/${id}`}>
                  <Button
                    type="button"
                    variant="outline"
                    className="border-0 text-slate-300 hover:bg-slate-700 hover:text-white"
                  >
                    Cancelar
                  </Button>
                </Link>
                <Button
                  type="submit"
                  disabled={updateMutation.isPending}
                  className="bg-linear-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg shadow-green-500/40"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {updateMutation.isPending ? 'Guardando...' : 'Guardar Cambios'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

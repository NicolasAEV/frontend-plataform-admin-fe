import { UseFormReturn, UseFieldArrayReturn } from 'react-hook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Plus } from 'lucide-react';
import { CreateRoutineDto } from '@/lib/schemas/routine.schema';
import { ExerciseFormFields } from './ExerciseFormFields';

interface RoutineFormCardProps {
  form: UseFormReturn<CreateRoutineDto>;
  fieldArray: UseFieldArrayReturn<CreateRoutineDto, 'exercises', 'id'>;
  onSubmit: (data: CreateRoutineDto) => void;
  onCancel: () => void;
  isSubmitting: boolean;
}

export function RoutineFormCard({
  form,
  fieldArray,
  onSubmit,
  onCancel,
  isSubmitting
}: RoutineFormCardProps) {
  const { register, handleSubmit, formState: { errors } } = form;
  const { fields, append, remove } = fieldArray;

  return (
    <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl">
      <CardHeader>
        <CardTitle className="text-white text-xl">Crear Nueva Rutina</CardTitle>
        <CardDescription className="text-slate-300">Diseña una plantilla de rutina de entrenamiento</CardDescription>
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
              <ExerciseFormFields
                key={field.id}
                index={index}
                register={register}
                errors={errors}
                onRemove={() => remove(index)}
                canRemove={fields.length > 1}
              />
            ))}
          </div>

          <div className="flex gap-3 justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="border-0 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              Cancelar
            </Button>
            <Button type="submit" disabled={isSubmitting} className="bg-linear-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg shadow-green-500/40">
              {isSubmitting ? 'Creando...' : 'Crear Rutina'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

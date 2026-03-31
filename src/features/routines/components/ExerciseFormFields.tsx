import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';
import { CreateRoutineDto } from '@/lib/schemas/routine.schema';

interface ExerciseFormFieldsProps {
  index: number;
  register: UseFormRegister<CreateRoutineDto>;
  errors: FieldErrors<CreateRoutineDto>;
  onRemove: () => void;
  canRemove: boolean;
}

export function ExerciseFormFields({
  index,
  register,
  errors,
  onRemove,
  canRemove
}: ExerciseFormFieldsProps) {
  return (
    <Card className="bg-slate-700/30 shadow-lg">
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
              <Label className="text-slate-300">Peso</Label>
              <Input
                placeholder="ej. 20kg, 15-20kg"
                className="bg-slate-600/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-green-500/50"
                {...register(`exercises.${index}.weight`)}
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
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="text-red-500 hover:text-red-600 hover:bg-red-50"
            onClick={onRemove}
            disabled={!canRemove}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

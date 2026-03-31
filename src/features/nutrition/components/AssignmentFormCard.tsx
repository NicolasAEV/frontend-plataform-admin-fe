import { Link } from 'react-router-dom';
import { UseFormRegister, FieldErrors } from 'react-hook-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { UserPlus } from 'lucide-react';
import { AssignNutritionPlanDto } from '@/lib/schemas/nutrition.schema';

interface DateFieldsProps {
  readonly register: UseFormRegister<AssignNutritionPlanDto>;
  readonly errors: FieldErrors<AssignNutritionPlanDto>;
}

function DateFields({ register, errors }: DateFieldsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label htmlFor="startDate" className="text-slate-300">
          Fecha de Inicio <span className="text-red-400">*</span>
        </Label>
        <Input
          id="startDate"
          type="date"
          required
          className={`bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-purple-500/50 ${
            errors.startDate ? 'ring-2 ring-red-500' : ''
          }`}
          {...register('startDate')}
        />
        {errors.startDate && (
          <p className="text-sm text-red-400">{errors.startDate.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="endDate" className="text-slate-300">
          Fecha de Fin (Opcional)
        </Label>
        <Input
          id="endDate"
          type="date"
          className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-purple-500/50"
          {...register('endDate')}
        />
      </div>
    </div>
  );
}

interface NotesFieldProps {
  readonly register: UseFormRegister<AssignNutritionPlanDto>;
}

function NotesField({ register }: NotesFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="notes" className="text-slate-300">
        Notas (Opcional)
      </Label>
      <Textarea
        id="notes"
        placeholder="Añade notas sobre esta asignación..."
        className="bg-slate-700/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-purple-500/50"
        {...register('notes')}
      />
    </div>
  );
}

interface FormActionsProps {
  readonly cancelPath: string;
  readonly isPending: boolean;
  readonly canSubmit: boolean;
}

function FormActions({ cancelPath, isPending, canSubmit }: FormActionsProps) {
  return (
    <div className="flex gap-3 justify-end">
      <Link to={cancelPath}>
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
        disabled={!canSubmit}
        className="bg-linear-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-lg shadow-purple-500/40"
      >
        <UserPlus className="h-4 w-4 mr-2" />
        {isPending ? 'Asignando...' : 'Asignar Plan'}
      </Button>
    </div>
  );
}

interface AssignmentFormCardProps {
  readonly isClientMode: boolean;
  readonly register: UseFormRegister<AssignNutritionPlanDto>;
  readonly errors: FieldErrors<AssignNutritionPlanDto>;
  readonly onSubmit: () => void;
  readonly isPending: boolean;
  readonly canSubmit: boolean;
  readonly cancelPath: string;
  readonly children: React.ReactNode;
}

export function AssignmentFormCard({
  isClientMode,
  register,
  errors,
  onSubmit,
  isPending,
  canSubmit,
  cancelPath,
  children,
}: AssignmentFormCardProps) {
  return (
    <Card className="lg:col-span-2 bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl">
      <CardHeader>
        <CardTitle className="text-white text-xl">Información de Asignación</CardTitle>
        <CardDescription className="text-slate-300">
          {isClientMode
            ? 'Selecciona el plan y configura las fechas'
            : 'Selecciona el cliente y configura las fechas'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-6">
          {children}

          <DateFields register={register} errors={errors} />
          <NotesField register={register} />
          <FormActions cancelPath={cancelPath} isPending={isPending} canSubmit={canSubmit} />
        </form>
      </CardContent>
    </Card>
  );
}

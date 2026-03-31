import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Weight, Target, Trash2, Ruler, Plus, X } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { ClientProgress } from '@/types/models.types';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreateProgressSchema, CreateProgressDto } from '@/lib/schemas/client.schema';
import { useAddProgress } from '../hooks/useClients';
import { useToast } from '@/contexts/ToastContext';

interface ProgressHistoryCardProps {
  readonly clientId: string;
  readonly progressData: ClientProgress[];
  readonly isLoading: boolean;
  readonly onDelete: (id: string) => void;
  readonly isDeleting: boolean;
}

// Mapeo de nombres de medidas a español
const measurementLabels: Record<string, string> = {
  chest: 'Pecho',
  biceps: 'Bíceps',
  waist: 'Cintura',
  hips: 'Cadera',
  quads: 'Cuádriceps',
  calves: 'Gemelos',
};

export function ProgressHistoryCard({
  clientId,
  progressData,
  isLoading,
  onDelete,
  isDeleting
}: ProgressHistoryCardProps) {
  const [showForm, setShowForm] = useState(false);
  const addProgressMutation = useAddProgress();
  const toast = useToast();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateProgressDto>({
    resolver: zodResolver(CreateProgressSchema),
    defaultValues: {
      clientId,
      recordDate: new Date().toISOString().split('T')[0],
    },
  });

  const onSubmit = (data: CreateProgressDto) => {
    addProgressMutation.mutate(data, {
      onSuccess: () => {
        setShowForm(false);
        reset({
          clientId,
          recordDate: new Date().toISOString().split('T')[0],
        });
      },
    });
  };

  return (
    <Card className="hover:shadow-purple-500/20 transition-all duration-300">
      <CardHeader className="relative pb-6">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <CardTitle>Historial de Progreso</CardTitle>
            <CardDescription>Seguimiento del progreso del cliente</CardDescription>
          </div>
          <Button 
            onClick={() => setShowForm(!showForm)}
            className="bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 hover:scale-105"
          >
            {showForm ? (
              <>
                <X className="h-4 w-4 mr-2" />
                Cancelar
              </>
            ) : (
              <>
                <Plus className="h-4 w-4 mr-2" />
                Agregar Registro
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {/* Form to add progress */}
        {showForm && (
          <form onSubmit={handleSubmit(onSubmit)} className="mb-6 p-4 bg-slate-700/30 rounded-xl space-y-4">
            <input type="hidden" {...register('clientId')} />
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="recordDate" className="text-slate-300">Fecha</Label>
                <Input
                  id="recordDate"
                  type="date"
                  className="bg-slate-600/50 border-0 text-white focus:ring-2 focus:ring-orange-500/50"
                  {...register('recordDate')}
                />
                {errors.recordDate && (
                  <p className="text-sm text-red-400">{errors.recordDate.message}</p>
                )}
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="weight" className="text-slate-300">Peso (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  placeholder="75.5"
                  className="bg-slate-600/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500/50"
                  {...register('weight', { valueAsNumber: true })}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="bodyFatPercentage" className="text-slate-300">% Grasa Corporal</Label>
                <Input
                  id="bodyFatPercentage"
                  type="number"
                  step="0.1"
                  placeholder="15.0"
                  className="bg-slate-600/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500/50"
                  {...register('bodyFatPercentage', { valueAsNumber: true })}
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="muscleMass" className="text-slate-300">Masa Muscular (kg)</Label>
                <Input
                  id="muscleMass"
                  type="number"
                  step="0.1"
                  placeholder="35.0"
                  className="bg-slate-600/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500/50"
                  {...register('muscleMass', { valueAsNumber: true })}
                />
              </div>
            </div>

            {/* Measurements */}
            <div className="space-y-3">
              <Label className="text-white font-medium">Medidas Corporales (cm)</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="chest" className="text-slate-400 text-sm">Pecho</Label>
                  <Input
                    id="chest"
                    type="number"
                    step="0.1"
                    placeholder="100"
                    className="bg-slate-600/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500/50"
                    {...register('measurements.chest', { valueAsNumber: true })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="biceps" className="text-slate-400 text-sm">Bíceps</Label>
                  <Input
                    id="biceps"
                    type="number"
                    step="0.1"
                    placeholder="35"
                    className="bg-slate-600/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500/50"
                    {...register('measurements.biceps', { valueAsNumber: true })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="waist" className="text-slate-400 text-sm">Cintura</Label>
                  <Input
                    id="waist"
                    type="number"
                    step="0.1"
                    placeholder="80"
                    className="bg-slate-600/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500/50"
                    {...register('measurements.waist', { valueAsNumber: true })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hips" className="text-slate-400 text-sm">Cadera</Label>
                  <Input
                    id="hips"
                    type="number"
                    step="0.1"
                    placeholder="95"
                    className="bg-slate-600/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500/50"
                    {...register('measurements.hips', { valueAsNumber: true })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="quads" className="text-slate-400 text-sm">Cuádriceps</Label>
                  <Input
                    id="quads"
                    type="number"
                    step="0.1"
                    placeholder="55"
                    className="bg-slate-600/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500/50"
                    {...register('measurements.quads', { valueAsNumber: true })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="calves" className="text-slate-400 text-sm">Gemelos</Label>
                  <Input
                    id="calves"
                    type="number"
                    step="0.1"
                    placeholder="38"
                    className="bg-slate-600/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500/50"
                    {...register('measurements.calves', { valueAsNumber: true })}
                  />
                </div>
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes" className="text-slate-300">Notas</Label>
              <Textarea
                id="notes"
                placeholder="Observaciones del progreso..."
                className="bg-slate-600/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500/50"
                {...register('notes')}
              />
            </div>

            <div className="flex justify-end">
              <Button 
                type="submit" 
                disabled={addProgressMutation.isPending}
                className="bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg shadow-orange-500/40"
              >
                {addProgressMutation.isPending ? 'Guardando...' : 'Guardar Progreso'}
              </Button>
            </div>
          </form>
        )}

        {isLoading && (
          <div className="text-center py-8">
            <p className="text-sm text-slate-300">Cargando progreso...</p>
          </div>
        )}

        {!isLoading && progressData && progressData.length > 0 && (
          <div className="space-y-3">
            {progressData.map((record, index, array) => (
              <div
                key={record.id}
                className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between p-5 bg-slate-700/30 rounded-xl hover:bg-slate-700/50 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 group"
              >
                {index < array.length - 1 && (
                  <div className="absolute bottom-0 left-5 right-5 h-px bg-linear-to-r from-transparent via-slate-600/20 to-transparent"></div>
                )}
                <div className="flex-1">
                  <p className="font-semibold text-white mb-2">{formatDate(record.recordDate)}</p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    {record.weight && (
                      <div className="flex items-center gap-2">
                        <Weight className="h-4 w-4 text-pink-400" />
                        <span className="text-slate-300">
                          <span className="text-white font-medium">{record.weight}</span> kg
                        </span>
                      </div>
                    )}
                    {record.bodyFatPercentage && (
                      <div className="flex items-center gap-2">
                        <Target className="h-4 w-4 text-amber-400" />
                        <span className="text-slate-300">
                          <span className="text-white font-medium">{record.bodyFatPercentage}</span>% grasa corporal
                        </span>
                      </div>
                    )}
                    {record.muscleMass && (
                      <div className="flex items-center gap-2">
                        <Ruler className="h-4 w-4 text-green-400" />
                        <span className="text-slate-300">
                          <span className="text-white font-medium">{record.muscleMass}</span> kg masa muscular
                        </span>
                      </div>
                    )}
                  </div>
                  
                  {/* Medidas corporales */}
                  {record.measurements && Object.keys(record.measurements).some(key => record.measurements?.[key as keyof typeof record.measurements]) && (
                    <div className="mt-3 p-3 bg-slate-800/50 rounded-lg">
                      <p className="text-xs text-slate-400 mb-2 font-medium">Medidas corporales (cm)</p>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 text-sm">
                        {Object.entries(record.measurements).map(([key, value]) => 
                          value ? (
                            <div key={key} className="text-center p-2 bg-slate-700/50 rounded">
                              <p className="text-slate-400 text-xs">{measurementLabels[key] || key}</p>
                              <p className="text-white font-medium">{value}</p>
                            </div>
                          ) : null
                        )}
                      </div>
                    </div>
                  )}
                  
                  {record.notes && (
                    <div className="mt-2">
                      <p className="text-sm text-slate-300 italic bg-slate-800/50 rounded-lg p-3">
                        "{record.notes}"
                      </p>
                    </div>
                  )}
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={async () => {
                      const confirmed = await toast.confirm({
                        title: 'Eliminar Registro',
                        message: '¿Estás seguro de que deseas eliminar este registro de progreso?',
                        confirmLabel: 'Eliminar',
                        cancelLabel: 'Cancelar',
                        variant: 'danger',
                      });
                      if (confirmed) {
                        onDelete(record.id);
                      }
                    }}
                    disabled={isDeleting}
                    className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-red-400 hover:border-red-500"
                  >
                    <Trash2 className="h-4 w-4 mr-2" />
                    Eliminar
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && (!progressData || progressData.length === 0) && (
          <div className="text-center py-12 bg-slate-700/20 rounded-xl border-2 border-dashed border-slate-600/30">
            <p className="text-sm text-slate-400">No hay registros de progreso aún</p>
            <p className="text-xs text-slate-500 mt-1">Añade el primer registro para comenzar el seguimiento</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

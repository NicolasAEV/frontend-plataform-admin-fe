import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { UtensilsCrossed, Plus, X, FileDown } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { NutritionPlanAssignment } from '@/types/models.types';
import { useExportNutritionPlanPdf } from '../hooks/useClients';
import { useToast } from '@/contexts/ToastContext';

interface NutritionAssignmentsCardProps {
  clientId: string;
  assignments: NutritionPlanAssignment[];
  isLoading: boolean;
  onRemove: (assignmentId: string) => void;
  isRemoving: boolean;
}

export function NutritionAssignmentsCard({
  clientId,
  assignments,
  isLoading,
  onRemove,
  isRemoving
}: NutritionAssignmentsCardProps) {
  const exportPdf = useExportNutritionPlanPdf();
  const toast = useToast();
  return (
    <Card className="hover:shadow-blue-500/20 transition-all duration-300">
      <CardHeader className="relative pb-6">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
              <UtensilsCrossed className="h-6 w-6 text-white" />
            </div>
            <div>
              <CardTitle>Planes Nutricionales</CardTitle>
              <CardDescription>Planes de alimentación asignados</CardDescription>
            </div>
          </div>
          <Link to={`/app/nutrition/assign?clientId=${clientId}`}>
            <Button className="bg-linear-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300 hover:scale-105">
              <Plus className="h-4 w-4 mr-2" />
              Asignar Plan
            </Button>
          </Link>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="text-center py-8">
            <p className="text-sm text-slate-300">Cargando planes...</p>
          </div>
        )}

        {!isLoading && assignments && assignments.length > 0 && (
          <div className="space-y-3">
            {assignments.map((assignment) => (
              <div
                key={assignment.id}
                className="p-5 bg-slate-700/30 rounded-xl hover:bg-slate-700/50 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h4 className="font-semibold text-white mb-2">{assignment.plan?.title}</h4>
                    <div className="flex flex-wrap gap-3 text-sm text-slate-300">
                      <span>Inicio: {formatDate(assignment.startDate)}</span>
                      {assignment.endDate && <span>Fin: {formatDate(assignment.endDate)}</span>}
                    </div>
                    {assignment.plan?.targetCalories && (
                      <p className="text-sm text-slate-400 mt-2">
                        Objetivo: {assignment.plan.targetCalories} calorías/día
                      </p>
                    )}
                    {assignment.notes && (
                      <p className="text-sm text-slate-400 mt-2 italic">{assignment.notes}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      className={
                        assignment.status === 'ACTIVE'
                          ? 'bg-linear-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/30'
                          : assignment.status === 'COMPLETED'
                          ? 'bg-linear-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/30'
                          : 'bg-slate-700 text-slate-300'
                      }
                    >
                      {assignment.status}
                    </Badge>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => exportPdf.mutate({ clientId, assignmentId: assignment.id })}
                      disabled={exportPdf.isPending}
                      className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-blue-400 hover:border-blue-500"
                      title="Exportar PDF"
                    >
                      <FileDown className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={async () => {
                        const confirmed = await toast.confirm({
                          title: 'Desasignar Plan Nutricional',
                          message: '¿Estás seguro de que deseas desasignar este plan nutricional del cliente?',
                          confirmLabel: 'Desasignar',
                          cancelLabel: 'Cancelar',
                          variant: 'warning',
                        });
                        if (confirmed) {
                          onRemove(assignment.id);
                        }
                      }}
                      disabled={isRemoving}
                      className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-red-400 hover:border-red-500"
                    >
                      <X className="h-4 w-4 mr-2" />
                      Desasignar
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {!isLoading && (!assignments || assignments.length === 0) && (
          <div className="text-center py-12 bg-slate-700/20 rounded-xl border-2 border-dashed border-slate-600/30">
            <UtensilsCrossed className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <p className="text-sm text-slate-400">No hay planes nutricionales asignados</p>
            <p className="text-xs text-slate-500 mt-1">Asigna un plan desde la página de nutrición</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Apple, History, ChevronDown, ChevronUp, Calendar, Flame, FileDown } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { NutritionPlanAssignment } from '@/types/models.types';
import { useExportNutritionPlanPdf } from '../hooks/useClients';

interface NutritionHistoryCardProps {
  readonly clientId: string;
  readonly assignments: NutritionPlanAssignment[];
  readonly isLoading: boolean;
}

const statusLabels: Record<string, string> = {
  ACTIVE: 'Activo',
  COMPLETED: 'Completado',
  PAUSED: 'Pausado',
};

const statusColors: Record<string, string> = {
  ACTIVE: 'bg-linear-to-r from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-500/30',
  COMPLETED: 'bg-linear-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/30',
  PAUSED: 'bg-linear-to-r from-yellow-500 to-yellow-600 text-white shadow-lg shadow-yellow-500/30',
};

export function NutritionHistoryCard({
  clientId,
  assignments,
  isLoading,
}: NutritionHistoryCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const exportPdf = useExportNutritionPlanPdf();

  // Separar activas del historial
  const activeAssignments = assignments.filter(a => a.status === 'ACTIVE');
  const historyAssignments = assignments.filter(a => a.status !== 'ACTIVE');

  return (
    <Card className="hover:shadow-purple-500/20 transition-all duration-300">
      <CardHeader className="relative pb-6">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-linear-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30">
              <History className="h-6 w-6 text-white" />
            </div>
            <div>
              <CardTitle>Historial de Planes Nutricionales</CardTitle>
              <CardDescription>
                {assignments.length} plan{assignments.length === 1 ? '' : 'es'} asignado{assignments.length === 1 ? '' : 's'} en total
              </CardDescription>
            </div>
          </div>
          {historyAssignments.length > 0 && (
            <Button
              variant="outline"
              onClick={() => setIsExpanded(!isExpanded)}
              className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="h-4 w-4 mr-2" />
                  Ocultar historial
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4 mr-2" />
                  Ver historial ({historyAssignments.length})
                </>
              )}
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="text-center py-8">
            <p className="text-sm text-slate-300">Cargando historial...</p>
          </div>
        )}

        {!isLoading && assignments.length > 0 && (
          <div className="space-y-4">
            {/* Planes activos */}
            {activeAssignments.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-slate-400 mb-3 flex items-center gap-2">
                  <Apple className="h-4 w-4" />
                  Activos actualmente
                </h4>
                <div className="space-y-3">
                  {activeAssignments.map((assignment) => (
                    <NutritionAssignmentItem 
                      key={assignment.id} 
                      assignment={assignment}
                      clientId={clientId}
                      onExportPdf={() => exportPdf.mutate({ clientId, assignmentId: assignment.id })}
                      isExporting={exportPdf.isPending}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Historial */}
            {isExpanded && historyAssignments.length > 0 && (
              <div>
                <div className="h-px bg-slate-700/50 my-4"></div>
                <h4 className="text-sm font-medium text-slate-400 mb-3 flex items-center gap-2">
                  <History className="h-4 w-4" />
                  Historial anterior
                </h4>
                <div className="space-y-3">
                  {historyAssignments.map((assignment) => (
                    <NutritionAssignmentItem 
                      key={assignment.id} 
                      assignment={assignment}
                      clientId={clientId}
                      onExportPdf={() => exportPdf.mutate({ clientId, assignmentId: assignment.id })}
                      isExporting={exportPdf.isPending}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {!isLoading && assignments.length === 0 && (
          <div className="text-center py-12 bg-slate-700/20 rounded-xl border-2 border-dashed border-slate-600/30">
            <History className="h-12 w-12 text-slate-400 mx-auto mb-4" />
            <p className="text-sm text-slate-400">Sin historial de planes nutricionales</p>
            <p className="text-xs text-slate-500 mt-1">Los planes asignados aparecerán aquí</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function NutritionAssignmentItem({ 
  assignment, 
  onExportPdf, 
  isExporting 
}: Readonly<{ 
  assignment: NutritionPlanAssignment;
  clientId: string;
  onExportPdf: () => void;
  isExporting: boolean;
}>) {
  return (
    <div className="p-5 bg-slate-700/30 rounded-xl hover:bg-slate-700/50 transition-all duration-300">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h4 className="font-semibold text-white">{assignment.plan?.title}</h4>
            <Badge className={statusColors[assignment.status] || 'bg-slate-700 text-slate-300'}>
              {statusLabels[assignment.status] || assignment.status}
            </Badge>
          </div>
          
          {assignment.plan?.description && (
            <p className="text-sm text-slate-400 mb-3">{assignment.plan.description}</p>
          )}

          <div className="flex flex-wrap gap-4 text-sm text-slate-300">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4 text-slate-400" />
              <span>Inicio: {formatDate(assignment.startDate)}</span>
            </div>
            {assignment.endDate && (
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4 text-slate-400" />
                <span>Fin: {formatDate(assignment.endDate)}</span>
              </div>
            )}
            {assignment.plan?.targetCalories && (
              <div className="flex items-center gap-1">
                <Flame className="h-4 w-4 text-orange-400" />
                <span>{assignment.plan.targetCalories} kcal/día</span>
              </div>
            )}
          </div>

          {/* Macros */}
          {assignment.plan?.macros && (
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-blue-500/20 rounded text-xs text-blue-300">
                P: {assignment.plan.macros.protein}g
              </span>
              <span className="px-2 py-1 bg-yellow-500/20 rounded text-xs text-yellow-300">
                C: {assignment.plan.macros.carbs}g
              </span>
              <span className="px-2 py-1 bg-red-500/20 rounded text-xs text-red-300">
                G: {assignment.plan.macros.fats}g
              </span>
            </div>
          )}

          {/* Meals */}
          {assignment.plan?.meals && assignment.plan.meals.length > 0 && (
            <div className="mt-3">
              <p className="text-xs text-slate-500 mb-2">
                {assignment.plan.meals.length} comida{assignment.plan.meals.length === 1 ? '' : 's'}:
              </p>
              <div className="flex flex-wrap gap-2">
                {assignment.plan.meals.slice(0, 5).map((meal) => (
                  <span
                    key={meal.id}
                    className="px-2 py-1 bg-slate-600/50 rounded text-xs text-slate-300"
                  >
                    {meal.name}
                  </span>
                ))}
                {assignment.plan.meals.length > 5 && (
                  <span className="px-2 py-1 bg-slate-600/50 rounded text-xs text-slate-400">
                    +{assignment.plan.meals.length - 5} más
                  </span>
                )}
              </div>
            </div>
          )}

          {assignment.notes && (
            <p className="text-sm text-slate-400 mt-3 italic border-l-2 border-purple-500/30 pl-3">
              {assignment.notes}
            </p>
          )}
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onExportPdf}
          disabled={isExporting}
          className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-purple-400 hover:border-purple-500"
          title="Exportar PDF"
        >
          <FileDown className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

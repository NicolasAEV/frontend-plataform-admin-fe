import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { useClient, useClientProgress, useDeleteProgress, useClientRoutineHistory, useClientNutritionHistory, useExportCombinedPdf } from '../hooks/useClients';
import { useClientRoutineAssignments, useRemoveRoutineAssignment } from '@/features/routines/hooks/useRoutines';
import { useClientNutritionAssignments, useRemoveNutritionAssignment } from '@/features/nutrition/hooks/useNutrition';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, FileDown, Pencil } from 'lucide-react';
import {
  PersonalInfoCard,
  PhysicalStatsCard,
  ProgressHistoryCard,
  ProgressChartCard,
  ProgressTimelineCard,
  RoutineAssignmentsCard,
  NutritionAssignmentsCard,
  RoutineHistoryCard,
  NutritionHistoryCard,
  MedicalNotesCard
} from '../components';
import { ClientChat } from '../components/ClientChat';
import { EditClientContainer } from '../containers/EditClientContainer';

export function ClientDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const { data: client, isLoading } = useClient(id!);
  const { data: progressData, isLoading: loadingProgress } = useClientProgress(id!);
  const { data: routineAssignments, isLoading: loadingRoutines } = useClientRoutineAssignments(id!);
  const { data: nutritionAssignments, isLoading: loadingNutrition } = useClientNutritionAssignments(id!);
  const { data: routineHistory, isLoading: loadingRoutineHistory } = useClientRoutineHistory(id!);
  const { data: nutritionHistory, isLoading: loadingNutritionHistory } = useClientNutritionHistory(id!);
  const deleteProgressMutation = useDeleteProgress();
  const removeRoutineAssignment = useRemoveRoutineAssignment();
  const removeNutritionAssignment = useRemoveNutritionAssignment();
  const exportCombinedPdf = useExportCombinedPdf();

  // Verificar si hay asignaciones activas para mostrar el botón de PDF combinado
  const hasActiveAssignments = (routineAssignments && routineAssignments.length > 0) || 
                                (nutritionAssignments && nutritionAssignments.length > 0);

  if (isLoading) {
    return (
      <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center py-12">
          <p className="text-slate-300">Loading client details...</p>
        </div>
      </section>
    );
  }

  if (!client) {
    return (
      <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center py-12">
          <p className="text-slate-300">Client not found</p>
          <Link to="/app/clients">
            <Button variant="outline" className="mt-4 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-orange-500">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Clients
            </Button>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header - Mobile Responsive */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <Link to="/app/clients">
              <Button variant="outline" size="icon" className="border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-orange-500 shrink-0">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white truncate">
                  {client.firstName} {client.lastName}
                </h1>
                <Badge
                  variant={client.isActive ? 'default' : 'secondary'}
                  className={client.isActive ? 'bg-linear-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30 shrink-0' : 'bg-slate-700 text-slate-300 shrink-0'}
                >
                  {client.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </div>
              <p className="text-slate-300 text-sm mt-1">Client Profile</p>
            </div>
          </div>

          {/* Action Buttons - Stack on mobile */}
          <div className="flex gap-2 sm:gap-3 flex-wrap sm:flex-nowrap sm:ml-auto">
            <Button
              onClick={() => setIsEditModalOpen(true)}
              variant="outline"
              size="sm"
              className="border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-orange-500 flex-1 sm:flex-initial"
            >
              <Pencil className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Edit Client</span>
            </Button>
            {hasActiveAssignments && (
              <Button
                onClick={() => exportCombinedPdf.mutate(id!)}
                disabled={exportCombinedPdf.isPending}
                size="sm"
                className="bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg shadow-orange-500/30 flex-1 sm:flex-initial whitespace-nowrap"
              >
                <FileDown className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">{exportCombinedPdf.isPending ? 'Generando...' : 'Descargar Plan'}</span>
              </Button>
            )}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <PersonalInfoCard client={client} />
          <PhysicalStatsCard client={client} />
        </div>

        {/* Gráfica de evolución de progreso */}
        <ProgressChartCard
          progressData={progressData || []}
          isLoading={loadingProgress}
        />

        {/* Timeline combinado de eventos */}
        <ProgressTimelineCard
          progressData={progressData || []}
          routineHistory={routineHistory || []}
          nutritionHistory={nutritionHistory || []}
          isLoading={loadingProgress || loadingRoutineHistory || loadingNutritionHistory}
        />

        <ProgressHistoryCard
          clientId={id!}
          progressData={progressData || []}
          isLoading={loadingProgress}
          onDelete={(id) => deleteProgressMutation.mutate(id)}
          isDeleting={deleteProgressMutation.isPending}
        />

        <RoutineAssignmentsCard
          clientId={id!}
          assignments={routineAssignments || []}
          isLoading={loadingRoutines}
          onRemove={(assignmentId) => removeRoutineAssignment.mutate(assignmentId)}
          isRemoving={removeRoutineAssignment.isPending}
        />

        <NutritionAssignmentsCard
          clientId={id!}
          assignments={nutritionAssignments || []}
          isLoading={loadingNutrition}
          onRemove={(assignmentId) => removeNutritionAssignment.mutate(assignmentId)}
          isRemoving={removeNutritionAssignment.isPending}
        />

        {/* Historial completo de rutinas */}
        <RoutineHistoryCard
          clientId={id!}
          assignments={routineHistory || []}
          isLoading={loadingRoutineHistory}
        />

        {/* Historial completo de planes nutricionales */}
        <NutritionHistoryCard
          clientId={id!}
          assignments={nutritionHistory || []}
          isLoading={loadingNutritionHistory}
        />

        {/* Chat con el cliente */}
        <ClientChat clientId={id!} clientName={`${client.firstName} ${client.lastName}`} />

        {client.medicalNotes && (
          <MedicalNotesCard notes={client.medicalNotes} />
        )}
      </div>

      <EditClientContainer
        client={client}
        open={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
      />
    </section>
  );
}

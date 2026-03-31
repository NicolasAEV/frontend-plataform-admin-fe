import { useNutritionAssignPage } from '../hooks/useNutritionAssignPage';
import { LoadingState } from '../components/LoadingState';
import { AssignPageHeader } from '../components/AssignPageHeader';
import { AssignmentSummaryCard } from '../components/AssignmentSummaryCard';
import { AssignmentFormCard } from '../components/AssignmentFormCard';
import { PlanSelector } from '../components/PlanSelector';
import { ClientSelector } from '../components/ClientSelector';

export function NutritionAssignPage() {
  const {
    // URL params
    clientIdFromQuery,

    // Loading state
    isLoading,
    loadingClients,
    loadingPlans,

    // Selected entities
    selectedPlan,
    selectedClient,
    selectedClientId,
    selectedPlanId,

    // Search
    searchTerm,
    setSearchTerm,
    planSearchTerm,
    setPlanSearchTerm,

    // Filtered lists
    filteredClients,
    filteredPlans,

    // Form
    form,
    onSubmit,
    canSubmit,

    // Mutation
    assignMutation,

    // Handlers
    handleClientSelect,
    handlePlanSelect,
  } = useNutritionAssignPage();

  const isClientMode = Boolean(clientIdFromQuery);
  const cancelPath = isClientMode
    ? `/app/clients/${clientIdFromQuery}`
    : '/app/nutrition';

  if (isLoading) {
    return (
      <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <LoadingState message="Cargando..." />
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <AssignPageHeader cancelPath={cancelPath} isClientMode={isClientMode} />

        <div className="grid gap-6 lg:grid-cols-3">
          <AssignmentSummaryCard
            isClientMode={isClientMode}
            client={selectedClient}
            plan={selectedPlan}
          />

          <AssignmentFormCard
            isClientMode={isClientMode}
            register={form.register}
            errors={form.formState.errors}
            onSubmit={form.handleSubmit(onSubmit)}
            isPending={assignMutation.isPending}
            canSubmit={canSubmit}
            cancelPath={cancelPath}
          >
            {isClientMode ? (
              <PlanSelector
                plans={filteredPlans}
                isLoading={loadingPlans}
                searchTerm={planSearchTerm}
                onSearchChange={setPlanSearchTerm}
                selectedPlanId={selectedPlanId}
                onPlanSelect={handlePlanSelect}
                error={form.formState.errors.planId?.message}
              />
            ) : (
              <ClientSelector
                clients={filteredClients}
                isLoading={loadingClients}
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                selectedClientId={selectedClientId}
                onClientSelect={handleClientSelect}
                error={form.formState.errors.clientId?.message}
              />
            )}
          </AssignmentFormCard>
        </div>
      </div>
    </section>
  );
}

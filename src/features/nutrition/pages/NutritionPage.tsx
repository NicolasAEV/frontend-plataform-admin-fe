import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useNutritionPageState } from '../hooks';
import {
  ArchiveFilterTabs,
  SearchInput,
  CreateNutritionPlanForm,
  NutritionPlansList,
  EmptyPlansList,
  LoadingState,
  PaginationControls,
} from '../components';

export function NutritionPage() {
  const {
    // State
    page,
    searchTerm,
    showCreateForm,
    archiveFilter,
    
    // Data
    data,
    isLoading,
    filteredPlans,
    
    // Mutations state
    isDeleting,
    isArchiving,
    isUnarchiving,
    
    // Actions
    setSearchTerm,
    setArchiveFilter,
    toggleCreateForm,
    closeCreateForm,
    handleDelete,
    handleArchive,
    handleUnarchive,
    goToNextPage,
    goToPrevPage,
  } = useNutritionPageState();

  return (
    <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header - Mobile Responsive */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
              Planes de Nutrición
            </h1>
            <p className="text-slate-300 text-sm sm:text-base mt-2">
              Crea y gestiona planes de alimentación con seguimiento de macros
            </p>
          </div>
          <div className="flex gap-2 sm:gap-3 flex-wrap sm:flex-nowrap">
            <ArchiveFilterTabs
              currentFilter={archiveFilter}
              onFilterChange={setArchiveFilter}
            />
            <Button
              onClick={toggleCreateForm}
              size="sm"
              className="bg-linear-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-xl shadow-purple-500/40 w-full sm:w-auto whitespace-nowrap"
            >
              <Plus className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Crear Plan</span>
            </Button>
          </div>
        </div>

        {/* Create Form */}
        {showCreateForm && (
          <CreateNutritionPlanForm onClose={closeCreateForm} />
        )}

        {/* Search */}
        <SearchInput
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Buscar planes de nutrición..."
        />

        {/* Content */}
        {isLoading && (
          <LoadingState message="Cargando planes de nutrición..." />
        )}

        {!isLoading && (!filteredPlans || filteredPlans.length === 0) && (
          <EmptyPlansList />
        )}

        {!isLoading && filteredPlans && filteredPlans.length > 0 && (
          <NutritionPlansList
            plans={filteredPlans}
            onDelete={handleDelete}
            onArchive={handleArchive}
            onUnarchive={handleUnarchive}
            isDeleting={isDeleting}
            isArchiving={isArchiving}
            isUnarchiving={isUnarchiving}
          />
        )}

        {/* Pagination */}
        {data && (
          <PaginationControls
            currentPage={page}
            totalPages={data.totalPages}
            onPrevPage={goToPrevPage}
            onNextPage={goToNextPage}
          />
        )}
      </div>
    </section>
  );
}

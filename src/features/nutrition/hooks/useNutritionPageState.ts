import { useState, useMemo, useCallback } from 'react';
import { useNutritionPlans, useDeleteNutritionPlan, useArchiveNutritionPlan, useUnarchiveNutritionPlan } from './useNutrition';
import { useToast } from '@/contexts/ToastContext';

export type ArchiveFilter = 'all' | 'active' | 'archived';

export function useNutritionPageState() {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [archiveFilter, setArchiveFilter] = useState<ArchiveFilter>('active');

  const { data, isLoading } = useNutritionPlans(page, 10, archiveFilter);
  const deleteMutation = useDeleteNutritionPlan();
  const archiveMutation = useArchiveNutritionPlan();
  const unarchiveMutation = useUnarchiveNutritionPlan();
  const toast = useToast();

  const filteredPlans = useMemo(() => {
    return data?.data.filter((plan) => 
      plan.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [data?.data, searchTerm]);

  const handleDelete = useCallback(async (id: string) => {
    const confirmed = await toast.confirm({
      title: 'Eliminar Plan de Nutrición',
      message: '¿Estás seguro de que deseas eliminar este plan de nutrición?',
      confirmLabel: 'Eliminar',
      cancelLabel: 'Cancelar',
      variant: 'danger',
    });
    if (confirmed) {
      deleteMutation.mutate(id);
    }
  }, [deleteMutation, toast]);

  const handleArchive = useCallback(async (id: string) => {
    const confirmed = await toast.confirm({
      title: 'Archivar Plan',
      message: '¿Archivar este plan? Podrás verlo en la sección de archivados.',
      confirmLabel: 'Archivar',
      cancelLabel: 'Cancelar',
      variant: 'warning',
    });
    if (confirmed) {
      archiveMutation.mutate(id);
    }
  }, [archiveMutation, toast]);

  const handleUnarchive = useCallback(async (id: string) => {
    const confirmed = await toast.confirm({
      title: 'Restaurar Plan',
      message: '¿Restaurar este plan? Volverá a aparecer en la lista de activos.',
      confirmLabel: 'Restaurar',
      cancelLabel: 'Cancelar',
      variant: 'info',
    });
    if (confirmed) {
      unarchiveMutation.mutate(id);
    }
  }, [unarchiveMutation, toast]);

  const goToNextPage = useCallback(() => {
    if (data && page < data.totalPages) {
      setPage((p) => p + 1);
    }
  }, [data, page]);

  const goToPrevPage = useCallback(() => {
    if (page > 1) {
      setPage((p) => p - 1);
    }
  }, [page]);

  const toggleCreateForm = useCallback(() => {
    setShowCreateForm((prev) => !prev);
  }, []);

  const closeCreateForm = useCallback(() => {
    setShowCreateForm(false);
  }, []);

  return {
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
    isDeleting: deleteMutation.isPending,
    isArchiving: archiveMutation.isPending,
    isUnarchiving: unarchiveMutation.isPending,
    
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
  };
}

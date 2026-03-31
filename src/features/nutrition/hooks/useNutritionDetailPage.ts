import { useParams, useNavigate } from 'react-router-dom';
import { useNutritionPlan, useDeleteNutritionPlan } from './useNutrition';
import { useToast } from '@/contexts/ToastContext';

export interface MacroChartDataItem {
  [key: string]: string | number;
  name: string;
  value: number;
  grams: number;
  color: string;
}

export function useNutritionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: plan, isLoading, refetch } = useNutritionPlan(id ?? '');
  const deleteMutation = useDeleteNutritionPlan();
  const toast = useToast();

  // Prepare data for the pie chart - let React Compiler handle memoization
  const macros = plan?.macros;
  const macroChartData: MacroChartDataItem[] = macros
    ? [
        {
          name: 'Proteína',
          value: macros.protein * 4,
          grams: macros.protein,
          color: '#ef4444',
        },
        {
          name: 'Carbohidratos',
          value: macros.carbs * 4,
          grams: macros.carbs,
          color: '#3b82f6',
        },
        {
          name: 'Grasas',
          value: macros.fats * 9,
          grams: macros.fats,
          color: '#eab308',
        },
      ]
    : [];

  const handleDelete = async () => {
    if (!id) return;

    const confirmed = await toast.confirm({
      title: 'Eliminar Plan de Nutrición',
      message: '¿Estás seguro de que deseas eliminar este plan de nutrición? Esta acción no se puede deshacer.',
      confirmLabel: 'Eliminar',
      cancelLabel: 'Cancelar',
      variant: 'danger',
    });

    if (confirmed) {
      deleteMutation.mutate(id, {
        onSuccess: () => {
          navigate('/app/nutrition');
        },
      });
    }
  };

  return {
    id,
    plan,
    isLoading,
    macroChartData,
    handleDelete,
    isDeleting: deleteMutation.isPending,
    refetch,
  };
}

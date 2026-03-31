import { useState, useMemo } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  useNutritionPlan,
  useAssignNutritionPlan,
  useNutritionPlans,
} from './useNutrition';
import { useClients, useClient } from '@/features/clients/hooks/useClients';
import {
  AssignNutritionPlanSchema,
  AssignNutritionPlanDto,
} from '@/lib/schemas/nutrition.schema';

export function useNutritionAssignPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const clientIdFromQuery = searchParams.get('clientId');
  const navigate = useNavigate();

  // Fetch plan if ID is provided
  const { data: plan, isLoading: loadingPlan } = useNutritionPlan(id ?? '');

  // Fetch all plans if coming from client page
  const { data: plansData, isLoading: loadingPlans } = useNutritionPlans(1, 100);

  // Fetch client if ID is in query params
  const { data: client, isLoading: loadingClient } = useClient(clientIdFromQuery ?? '');

  // Fetch all clients if coming from nutrition page
  const { data: clientsData, isLoading: loadingClients } = useClients(1, 100);

  const assignMutation = useAssignNutritionPlan();

  // Search states
  const [searchTerm, setSearchTerm] = useState('');
  const [planSearchTerm, setPlanSearchTerm] = useState('');

  // Selection states - initialize from URL params
  const [selectedClientId, setSelectedClientId] = useState<string>(clientIdFromQuery ?? '');
  const [selectedPlanId, setSelectedPlanId] = useState<string>(id ?? '');

  // Form setup
  const form = useForm<AssignNutritionPlanDto>({
    resolver: zodResolver(AssignNutritionPlanSchema),
    defaultValues: {
      planId: id,
      clientId: clientIdFromQuery ?? undefined,
    },
  });

  // Filtered lists
  const filteredClients = useMemo(() => {
    return clientsData?.data
      ?.filter((c) => c.isActive)
      .filter((c) =>
        `${c.firstName} ${c.lastName} ${c.email}`
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      );
  }, [clientsData?.data, searchTerm]);

  const filteredPlans = useMemo(() => {
    return plansData?.data
      ?.filter((p) => !p.isArchived)
      .filter((p) =>
        `${p.title} ${p.description ?? ''}`
          .toLowerCase()
          .includes(planSearchTerm.toLowerCase())
      );
  }, [plansData?.data, planSearchTerm]);

  // Selected entities
  const selectedPlan = useMemo(() => {
    if (!selectedPlanId) return null;
    return plan ?? plansData?.data?.find((p) => p.id === selectedPlanId) ?? null;
  }, [selectedPlanId, plan, plansData?.data]);

  const selectedClient = useMemo(() => {
    if (!selectedClientId) return null;
    return client ?? clientsData?.data?.find((c) => c.id === selectedClientId) ?? null;
  }, [selectedClientId, client, clientsData?.data]);

  // Handlers
  const handleClientSelect = (clientId: string) => {
    setSelectedClientId(clientId);
    form.setValue('clientId', clientId);
  };

  const handlePlanSelect = (planId: string) => {
    setSelectedPlanId(planId);
    form.setValue('planId', planId);
  };

  const onSubmit = (formData: AssignNutritionPlanDto) => {
    const cleanedData = {
      ...formData,
      endDate: formData.endDate || undefined,
      notes: formData.notes || undefined,
    };

    assignMutation.mutate(cleanedData, {
      onSuccess: () => {
        if (clientIdFromQuery) {
          navigate(`/app/clients/${clientIdFromQuery}`);
        } else {
          navigate('/app/nutrition');
        }
      },
      onError: (error) => {
        console.error('❌ Nutrition assignment error:', error);
      },
    });
  };

  const isLoading = loadingPlan || loadingClient || loadingPlans || loadingClients;
  const canSubmit = Boolean(selectedClientId) && Boolean(selectedPlanId) && !assignMutation.isPending;

  return {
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
  };
}

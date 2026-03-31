import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNutritionDetailPage } from '../hooks/useNutritionDetailPage';
import { LoadingState } from '../components/LoadingState';
import { DetailPageHeader } from '../components/DetailPageHeader';
import { PlanInfoCard } from '../components/PlanInfoCard';
import { MacrosCard } from '../components/MacrosCard';
import { MealsGrid } from '../components/MealsGrid';
import { ModifyPlanDialog } from '@/features/chat/components/ModifyPlanDialog';

export function NutritionDetailPage() {
  const [modifyDialogOpen, setModifyDialogOpen] = useState(false);
  const { id, plan, isLoading, macroChartData, handleDelete, isDeleting, refetch } =
    useNutritionDetailPage();

  if (isLoading) {
    return (
      <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <LoadingState message="Cargando plan de nutrición..." />
        </div>
      </section>
    );
  }

  if (!plan || !id) {
    return (
      <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center py-12">
          <p className="text-slate-300">Plan de nutrición no encontrado</p>
          <Link to="/app/nutrition">
            <Button
              variant="outline"
              className="mt-4 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-purple-500"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Volver a Planes de Nutrición
            </Button>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <DetailPageHeader
          id={id}
          title={plan.title}
          isArchived={plan.isArchived}
          isDeleting={isDeleting}
          onDelete={handleDelete}
          onModifyWithAI={() => setModifyDialogOpen(true)}
        />

        <div className="grid gap-6 md:grid-cols-2">
          <PlanInfoCard
            description={plan.description}
            targetCalories={plan.targetCalories}
            mealsCount={plan.meals?.length ?? 0}
            createdAt={plan.createdAt}
          />

          <MacrosCard
            chartData={macroChartData}
            protein={plan.macros.protein}
            carbs={plan.macros.carbs}
            fats={plan.macros.fats}
            targetCalories={plan.targetCalories}
          />
        </div>

        <MealsGrid meals={plan.meals} />
      </div>

      {/* Modify Plan Dialog */}
      <ModifyPlanDialog
        open={modifyDialogOpen}
        onOpenChange={setModifyDialogOpen}
        planId={id}
        planType="nutrition"
        planTitle={plan.title}
        onSuccess={() => refetch()}
      />
    </section>
  );
}

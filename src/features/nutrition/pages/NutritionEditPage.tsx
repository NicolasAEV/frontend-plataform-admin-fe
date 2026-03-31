import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useNutritionEditPage } from '../hooks/useNutritionEditPage';
import { LoadingState } from '../components/LoadingState';
import { EditPageHeader } from '../components/EditPageHeader';
import { EditNutritionForm } from '../components/EditNutritionForm';

export function NutritionEditPage() {
  const {
    id,
    plan,
    isLoading,
    register,
    handleSubmit,
    control,
    errors,
    onSubmit,
    mealFields,
    appendMeal,
    removeMeal,
    proteinPct,
    setProteinPct,
    carbsPct,
    setCarbsPct,
    fatsPct,
    setFatsPct,
    totalPct,
    watchedMacros,
    updateMutation,
  } = useNutritionEditPage();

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
        <EditPageHeader backPath={`/app/nutrition/${id}`} />

        <EditNutritionForm
          register={register}
          control={control}
          errors={errors}
          onSubmit={handleSubmit(onSubmit)}
          isPending={updateMutation.isPending}
          cancelPath={`/app/nutrition/${id}`}
          proteinPct={proteinPct}
          carbsPct={carbsPct}
          fatsPct={fatsPct}
          totalPct={totalPct}
          onProteinChange={setProteinPct}
          onCarbsChange={setCarbsPct}
          onFatsChange={setFatsPct}
          watchedMacros={watchedMacros}
          mealFields={mealFields}
          onAddMeal={appendMeal}
          onRemoveMeal={removeMeal}
        />
      </div>
    </section>
  );
}

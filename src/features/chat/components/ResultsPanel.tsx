import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Sparkles,
  CheckCircle,
  AlertCircle,
  Loader2,
  Save
} from 'lucide-react';
import { GeneratedRoutinePlan, GeneratedNutritionPlan, PlanType } from '@/api/chat/chat.api';
import { RoutinePlanView } from './RoutinePlanView';
import { NutritionPlanView } from './NutritionPlanView';

interface ResultsPanelProps {
  isPending: boolean;
  isSuccess: boolean;
  isError: boolean;
  error: Error | null;
  data: { data: GeneratedRoutinePlan | GeneratedNutritionPlan } | undefined;
  planType: PlanType;
  isSaved: boolean;
  isSaving: boolean;
  saveError: string | undefined;
  onSave: () => void;
  onViewSaved: () => void;
  isRoutinePlan: (data: any) => data is GeneratedRoutinePlan;
}

export function ResultsPanel({
  isPending,
  isSuccess,
  isError,
  error,
  data,
  planType,
  isSaved,
  isSaving,
  saveError,
  onSave,
  onViewSaved,
  isRoutinePlan
}: ResultsPanelProps) {
  return (
    <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl">
      <CardHeader>
        <CardTitle className="text-white text-xl flex items-center gap-2">
          Resultado
          {isSuccess && <CheckCircle className="h-5 w-5 text-green-400" />}
          {isError && <AlertCircle className="h-5 w-5 text-red-400" />}
        </CardTitle>
        <CardDescription className="text-slate-300">
          {isPending
            ? 'Procesando tu solicitud...'
            : isSuccess
            ? 'Plan generado exitosamente'
            : isError
            ? 'Error al generar el plan'
            : 'Tu plan generado aparecerá aquí'}
        </CardDescription>
      </CardHeader>
      <CardContent className="max-h-[600px] overflow-y-auto">
        {isPending && (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-purple-500/30 rounded-full animate-pulse" />
              <Sparkles className="absolute inset-0 m-auto h-8 w-8 text-purple-400 animate-bounce" />
            </div>
            <p className="text-slate-400 mt-4">
              La IA está trabajando en tu plan...
            </p>
            <p className="text-slate-500 text-sm mt-1">
              Esto puede tomar unos segundos
            </p>
          </div>
        )}

        {isError && (
          <div className="text-center py-12">
            <AlertCircle className="h-12 w-12 text-red-400 mx-auto mb-4" />
            <p className="text-red-400 font-medium">
              Error al generar el plan
            </p>
            <p className="text-slate-400 text-sm mt-2">
              {error?.message || 'Intenta de nuevo más tarde'}
            </p>
          </div>
        )}

        {isSuccess && data && (
          <>
            {isRoutinePlan(data.data)
              ? <RoutinePlanView plan={data.data} />
              : <NutritionPlanView plan={data.data as GeneratedNutritionPlan} />
            }

            {/* Save Button */}
            <div className="mt-6 pt-6 border-t border-slate-700">
              {isSaved ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-center gap-2 text-green-400">
                    <CheckCircle className="h-5 w-5" />
                    <span className="font-medium">
                      ¡Plan guardado exitosamente!
                    </span>
                  </div>
                  <Button
                    onClick={onViewSaved}
                    variant="outline"
                    className="w-full border-purple-500 text-purple-400 hover:bg-purple-500/10"
                  >
                    Ver en{' '}
                    {planType === 'routine'
                      ? 'Rutinas'
                      : 'Planes Nutricionales'}
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={onSave}
                  disabled={isSaving}
                  className="w-full bg-linear-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-xl shadow-green-500/30"
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Guardando...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Guardar{' '}
                      {planType === 'routine'
                        ? 'Rutina'
                        : 'Plan Nutricional'}
                    </>
                  )}
                </Button>
              )}

              {saveError && (
                <p className="text-red-400 text-sm mt-2 text-center">
                  Error al guardar: {saveError}
                </p>
              )}
            </div>
          </>
        )}

        {!isPending && !isSuccess && !isError && (
          <div className="text-center py-12">
            <Sparkles className="h-12 w-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-500">
              Describe el plan que necesitas y presiona "Generar"
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

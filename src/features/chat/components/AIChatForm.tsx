import { RefObject } from 'react';
import { UseMutationResult } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Loader2 } from 'lucide-react';
import { PlanType, GeneratePlanResponse, GeneratedRoutinePlan, NutritionPace, TrainingGoal } from '@/api/chat/chat.api';
import { PlanTypeSelector, FileUploadArea, ResultsPanel, ClientSelector, NutritionPaceSelector, TrainingGoalSelector } from './';
import { Client } from '@/types/models.types';

/**
 * AI Chat Form - Presentational Component
 *
 * Responsibilities:
 * - Render AI chat UI (form inputs, results panel)
 * - Display loading and error states
 * - Handle user interactions (trigger callbacks)
 *
 * Does NOT handle:
 * - Data fetching or mutations (receives from container)
 * - Form state management (receives state and setters)
 * - Business logic or validations
 * - Navigation logic
 * - File validation logic
 * - DTO conversions
 */

interface AIChatFormProps {
  prompt: string;
  planType: PlanType;
  selectedFile: File | null;
  selectedClient: Client | null;
  nutritionPace: NutritionPace;
  trainingGoal: TrainingGoal;
  fileInputRef: RefObject<HTMLInputElement | null>;
  isSaved: boolean;
  onPromptChange: (value: string) => void;
  onPlanTypeChange: (type: PlanType) => void;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onRemoveFile: () => void;
  onClientSelect: (client: Client | null) => void;
  onNutritionPaceChange: (pace: NutritionPace) => void;
  onTrainingGoalChange: (goal: TrainingGoal) => void;
  onSubmit: (e: React.FormEvent) => void;
  onSavePlan: () => void;
  onViewSaved: () => void;
  generateMutation: UseMutationResult<GeneratePlanResponse, Error, any, unknown>;
  isSaving: boolean;
  saveError?: string;
  isRoutinePlan: (data: any) => data is GeneratedRoutinePlan;
}

export function AIChatForm({
  prompt,
  planType,
  selectedFile,
  selectedClient,
  nutritionPace,
  trainingGoal,
  fileInputRef,
  isSaved,
  onPromptChange,
  onPlanTypeChange,
  onFileChange,
  onRemoveFile,
  onClientSelect,
  onNutritionPaceChange,
  onTrainingGoalChange,
  onSubmit,
  onSavePlan,
  onViewSaved,
  generateMutation,
  isSaving,
  saveError,
  isRoutinePlan,
}: Readonly<AIChatFormProps>) {
  return (
    <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-purple-400" />
            Asistente IA
          </h1>
          <p className="text-slate-300 mt-2">
            Genera planes de entrenamiento o nutrición personalizados con inteligencia artificial
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Input Form */}
          <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl">
            <CardHeader>
              <CardTitle className="text-white text-xl">Generar Plan</CardTitle>
              <CardDescription className="text-slate-300">
                Describe el plan que necesitas y opcionalmente sube un archivo de referencia
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={onSubmit} className="space-y-6">
                <PlanTypeSelector selectedType={planType} onTypeChange={onPlanTypeChange} />

                <ClientSelector
                  selectedClient={selectedClient}
                  onClientSelect={onClientSelect}
                />

                {planType === 'routine' && (
                  <TrainingGoalSelector
                    selectedGoal={trainingGoal}
                    onGoalChange={onTrainingGoalChange}
                  />
                )}

                {planType === 'nutrition' && (
                  <NutritionPaceSelector
                    selectedPace={nutritionPace}
                    onPaceChange={onNutritionPaceChange}
                  />
                )}

                <div className="space-y-2">
                  <Label htmlFor="prompt" className="text-slate-300">
                    Describe tu plan
                  </Label>
                  <Textarea
                    id="prompt"
                    value={prompt}
                    onChange={(e) => onPromptChange(e.target.value)}
                    placeholder={
                      planType === 'routine'
                        ? 'Ej: Genera una rutina de hipertrofia para 4 días a la semana, enfocada en pecho y espalda. Nivel intermedio, 1 hora por sesión.'
                        : 'Ej: Crea un plan nutricional de 2500 calorías para ganancia muscular, con 5 comidas al día. Sin lactosa.'
                    }
                    className="min-h-[120px] bg-slate-700/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-purple-500/50"
                  />
                </div>

                <FileUploadArea
                  selectedFile={selectedFile}
                  fileInputRef={fileInputRef}
                  onFileChange={onFileChange}
                  onRemoveFile={onRemoveFile}
                />

                <Button
                  type="submit"
                  disabled={!prompt.trim() || generateMutation.isPending}
                  className="w-full bg-linear-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white shadow-xl shadow-purple-500/40"
                >
                  {generateMutation.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generando plan...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generar con IA
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Results Panel */}
          <ResultsPanel
            isPending={generateMutation.isPending}
            isSuccess={generateMutation.isSuccess}
            isError={generateMutation.isError}
            error={generateMutation.error}
            data={generateMutation.data}
            planType={planType}
            isSaved={isSaved}
            isSaving={isSaving}
            saveError={saveError}
            onSave={onSavePlan}
            onViewSaved={onViewSaved}
            isRoutinePlan={isRoutinePlan}
          />
        </div>
      </div>
    </section>
  );
}

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { UtensilsCrossed, User, Mail, Flame } from 'lucide-react';
import type { Client, NutritionPlan } from '@/types/models.types';

interface ClientSummaryProps {
  readonly client: Client;
}

function ClientSummary({ client }: ClientSummaryProps) {
  return (
    <>
      <div>
        <h3 className="font-semibold text-white text-lg mb-2">
          {client.firstName} {client.lastName}
        </h3>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <Mail className="h-4 w-4 text-orange-400" />
            <span>{client.email}</span>
          </div>
        </div>
      </div>
      <div className="pt-3 relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
        <Badge className="bg-orange-500/20 text-orange-300 border border-orange-500/30">
          {client.isActive ? 'Activo' : 'Inactivo'}
        </Badge>
      </div>
    </>
  );
}

interface PlanSummaryProps {
  readonly plan: NutritionPlan;
}

function PlanSummary({ plan }: PlanSummaryProps) {
  return (
    <>
      <div>
        <h3 className="font-semibold text-white text-lg mb-2">{plan.title}</h3>
        {plan.description && (
          <p className="text-sm text-slate-300">{plan.description}</p>
        )}
      </div>

      {plan.targetCalories > 0 && (
        <div className="p-3 bg-slate-700/30 rounded-lg">
          <div className="flex items-center gap-2 mb-1">
            <Flame className="h-4 w-4 text-purple-400" />
            <span className="text-xs text-slate-400">Calorías Objetivo</span>
          </div>
          <p className="text-lg font-semibold text-white">{plan.targetCalories} cal/día</p>
        </div>
      )}

      {plan.macros && (
        <div className="space-y-2">
          <p className="text-xs text-slate-400 font-semibold">Macros</p>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="p-2 bg-red-500/10 border border-red-500/20 rounded text-center">
              <p className="text-slate-400">Proteína</p>
              <p className="font-semibold text-white">{plan.macros.protein}g</p>
            </div>
            <div className="p-2 bg-blue-500/10 border border-blue-500/20 rounded text-center">
              <p className="text-slate-400">Carbos</p>
              <p className="font-semibold text-white">{plan.macros.carbs}g</p>
            </div>
            <div className="p-2 bg-yellow-500/10 border border-yellow-500/20 rounded text-center">
              <p className="text-slate-400">Grasas</p>
              <p className="font-semibold text-white">{plan.macros.fats}g</p>
            </div>
          </div>
        </div>
      )}

      <div className="pt-3 relative">
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
        <Badge className="bg-purple-500/20 text-purple-300 border border-purple-500/30">
          {plan.meals?.length ?? 0} comidas
        </Badge>
      </div>
    </>
  );
}

interface EmptyStateProps {
  readonly isClientMode: boolean;
}

function EmptyState({ isClientMode }: EmptyStateProps) {
  return (
    <div className="text-center py-8">
      <p className="text-sm text-slate-400">
        {isClientMode ? 'Información del cliente' : 'Selecciona un plan'}
      </p>
    </div>
  );
}

interface AssignmentSummaryCardProps {
  readonly isClientMode: boolean;
  readonly client: Client | null;
  readonly plan: NutritionPlan | null;
}

export function AssignmentSummaryCard({ isClientMode, client, plan }: AssignmentSummaryCardProps) {
  return (
    <Card className="lg:col-span-1 bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl">
      <CardHeader className="relative pb-6">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
        <div className="flex items-center gap-3">
          <div
            className={`w-12 h-12 ${
              isClientMode
                ? 'bg-linear-to-br from-orange-500 to-orange-600 shadow-lg shadow-orange-500/30'
                : 'bg-linear-to-br from-purple-500 to-purple-600 shadow-lg shadow-purple-500/30'
            } rounded-xl flex items-center justify-center`}
          >
            {isClientMode ? (
              <User className="h-6 w-6 text-white" />
            ) : (
              <UtensilsCrossed className="h-6 w-6 text-white" />
            )}
          </div>
          <div>
            <CardTitle className="text-lg">
              {isClientMode ? 'Cliente' : 'Plan a Asignar'}
            </CardTitle>
            <CardDescription>
              {isClientMode ? 'Información del cliente' : 'Resumen del plan'}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {isClientMode && client && <ClientSummary client={client} />}
        {!isClientMode && plan && <PlanSummary plan={plan} />}
        {!(isClientMode && client) && !(!isClientMode && plan) && (
          <EmptyState isClientMode={isClientMode} />
        )}
      </CardContent>
    </Card>
  );
}

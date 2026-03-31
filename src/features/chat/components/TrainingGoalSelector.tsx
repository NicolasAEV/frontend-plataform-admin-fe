import { Label } from '@/components/ui/label';
import { TrainingGoal } from '@/api/chat/chat.api';
import { Target, ChevronDown } from 'lucide-react';

interface TrainingGoalSelectorProps {
  selectedGoal: TrainingGoal;
  onGoalChange: (goal: TrainingGoal) => void;
}

const goalOptions: Array<{ value: TrainingGoal; label: string; description: string }> = [
  {
    value: 'volume',
    label: 'Volumen / Hipertrofia',
    description: 'Enfocado en ganar masa muscular con alto volumen de entrenamiento',
  },
  {
    value: 'definition',
    label: 'Definición',
    description: 'Mantener músculo mientras se reduce grasa corporal',
  },
  {
    value: 'maintenance',
    label: 'Mantenimiento',
    description: 'Conservar la condición física actual sin cambios drásticos',
  },
  {
    value: 'recomposition',
    label: 'Recomposición Corporal',
    description: 'Ganar músculo y perder grasa simultáneamente',
  },
];

export function TrainingGoalSelector({
  selectedGoal,
  onGoalChange,
}: Readonly<TrainingGoalSelectorProps>) {
  const selectedOption = goalOptions.find((opt) => opt.value === selectedGoal);

  return (
    <div className="space-y-2">
      <Label htmlFor="trainingGoal" className="text-slate-300 flex items-center gap-2">
        <Target className="h-4 w-4 text-purple-400" />
        Objetivo de Entrenamiento
      </Label>
      <div className="relative">
        <select
          id="trainingGoal"
          value={selectedGoal}
          onChange={(e) => onGoalChange(e.target.value as TrainingGoal)}
          className="w-full appearance-none bg-slate-700/50 border-0 text-white rounded-lg px-4 py-3 pr-10 focus:ring-2 focus:ring-purple-500/50 focus:outline-none cursor-pointer"
        >
          {goalOptions.map((option) => (
            <option key={option.value} value={option.value} className="bg-slate-800">
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
      </div>
      {selectedOption && (
        <p className="text-xs text-slate-400 italic">{selectedOption.description}</p>
      )}
    </div>
  );
}

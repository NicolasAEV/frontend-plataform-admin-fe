import { Label } from '@/components/ui/label';
import { NutritionPace } from '@/api/chat/chat.api';
import { Flame, ChevronDown } from 'lucide-react';

interface NutritionPaceSelectorProps {
  selectedPace: NutritionPace;
  onPaceChange: (pace: NutritionPace) => void;
}

const paceOptions: Array<{ value: NutritionPace; label: string; description: string }> = [
  {
    value: 'slow',
    label: 'Lento',
    description: 'Déficit/superávit calórico moderado, cambios graduales',
  },
  {
    value: 'moderate',
    label: 'Moderado',
    description: 'Balance entre resultados y sostenibilidad',
  },
  {
    value: 'intense',
    label: 'Intenso',
    description: 'Déficit/superávit calórico agresivo, resultados rápidos',
  },
];

export function NutritionPaceSelector({
  selectedPace,
  onPaceChange,
}: Readonly<NutritionPaceSelectorProps>) {
  const selectedOption = paceOptions.find((opt) => opt.value === selectedPace);

  return (
    <div className="space-y-2">
      <Label htmlFor="nutritionPace" className="text-slate-300 flex items-center gap-2">
        <Flame className="h-4 w-4 text-orange-400" />
        Ritmo del Plan Nutricional
      </Label>
      <div className="relative">
        <select
          id="nutritionPace"
          value={selectedPace}
          onChange={(e) => onPaceChange(e.target.value as NutritionPace)}
          className="w-full appearance-none bg-slate-700/50 border-0 text-white rounded-lg px-4 py-3 pr-10 focus:ring-2 focus:ring-purple-500/50 focus:outline-none cursor-pointer"
        >
          {paceOptions.map((option) => (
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
      <p className="text-xs text-slate-400">
        El ritmo determina qué tan agresivo será el déficit o superávit calórico del plan
      </p>
    </div>
  );
}

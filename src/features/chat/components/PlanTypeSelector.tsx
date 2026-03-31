import { Dumbbell, UtensilsCrossed } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { PlanType } from '@/api/chat/chat.api';

interface PlanTypeSelectorProps {
  selectedType: PlanType;
  onTypeChange: (type: PlanType) => void;
}

export function PlanTypeSelector({ selectedType, onTypeChange }: PlanTypeSelectorProps) {
  return (
    <div className="space-y-2">
      <Label className="text-slate-300">Tipo de Plan</Label>
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onTypeChange('routine')}
          className={`flex items-center justify-center gap-2 p-4 rounded-xl transition-all ${
            selectedType === 'routine'
              ? 'bg-purple-500/20 border-2 border-purple-500 text-purple-400'
              : 'bg-slate-700/50 border-2 border-transparent text-slate-400 hover:bg-slate-700'
          }`}
        >
          <Dumbbell className="h-5 w-5" />
          <span className="font-medium">Rutina de Ejercicio</span>
        </button>
        <button
          type="button"
          onClick={() => onTypeChange('nutrition')}
          className={`flex items-center justify-center gap-2 p-4 rounded-xl transition-all ${
            selectedType === 'nutrition'
              ? 'bg-purple-500/20 border-2 border-purple-500 text-purple-400'
              : 'bg-slate-700/50 border-2 border-transparent text-slate-400 hover:bg-slate-700'
          }`}
        >
          <UtensilsCrossed className="h-5 w-5" />
          <span className="font-medium">Plan Nutricional</span>
        </button>
      </div>
    </div>
  );
}

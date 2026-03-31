import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface MacroPercentageInputProps {
  readonly label: string;
  readonly value: number;
  readonly onChange: (value: number) => void;
}

export function MacroPercentageInput({ label, value, onChange }: MacroPercentageInputProps) {
  return (
    <div className="space-y-2">
      <Label className="text-slate-300">{label} (%)</Label>
      <Input
        type="number"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-purple-500/50"
      />
    </div>
  );
}

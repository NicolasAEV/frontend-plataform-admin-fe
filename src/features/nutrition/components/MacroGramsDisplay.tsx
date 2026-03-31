import { Label } from '@/components/ui/label';

interface MacroGramsDisplayProps {
  readonly label: string;
  readonly grams: number;
}

export function MacroGramsDisplay({ label, grams }: MacroGramsDisplayProps) {
  return (
    <div className="space-y-2">
      <Label className="text-slate-400 text-sm">{label}</Label>
      <div className="h-10 flex items-center px-3 bg-slate-600/30 rounded-md text-white font-semibold">
        {grams}g
      </div>
    </div>
  );
}

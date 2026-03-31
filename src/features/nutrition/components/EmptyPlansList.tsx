import { Card, CardContent } from '@/components/ui/card';
import { UtensilsCrossed } from 'lucide-react';

interface EmptyPlansListProps {
  readonly message?: string;
}

export function EmptyPlansList({ message = 'No se encontraron planes de nutrición' }: EmptyPlansListProps) {
  return (
    <Card className="bg-slate-800/70 backdrop-blur rounded-2xl">
      <CardContent className="text-center py-12">
        <UtensilsCrossed className="h-12 w-12 text-purple-400 mx-auto mb-4" />
        <p className="text-slate-300">{message}</p>
      </CardContent>
    </Card>
  );
}

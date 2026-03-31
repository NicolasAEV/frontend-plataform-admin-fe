import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface MedicalNotesCardProps {
  notes: string;
}

export function MedicalNotesCard({ notes }: MedicalNotesCardProps) {
  return (
    <Card className="hover:shadow-red-500/20 transition-all duration-300">
      <CardHeader className="relative pb-6">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
        <CardTitle>Medical Notes</CardTitle>
        <CardDescription>Important health information</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="p-5 bg-slate-700/30 rounded-xl border-l-4 border-red-500">
          <p className="text-base text-slate-200 leading-relaxed">{notes}</p>
        </div>
      </CardContent>
    </Card>
  );
}

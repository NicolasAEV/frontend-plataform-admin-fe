import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface EditPageHeaderProps {
  readonly backPath: string;
}

export function EditPageHeader({ backPath }: EditPageHeaderProps) {
  return (
    <div className="flex items-center gap-4">
      <Link to={backPath}>
        <Button
          variant="outline"
          size="icon"
          className="border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-purple-500"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
      </Link>
      <div className="flex-1">
        <h1 className="text-3xl font-bold tracking-tight text-white">
          Editar Plan de Nutrición
        </h1>
        <p className="text-slate-300 mt-1">Actualiza la información del plan</p>
      </div>
    </div>
  );
}

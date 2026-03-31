import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

interface AssignPageHeaderProps {
  readonly cancelPath: string;
  readonly isClientMode: boolean;
}

export function AssignPageHeader({ cancelPath, isClientMode }: AssignPageHeaderProps) {
  return (
    <div className="flex items-center gap-4">
      <Link to={cancelPath}>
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
          Asignar Plan Nutricional
        </h1>
        <p className="text-slate-300 mt-1">
          {isClientMode ? 'Selecciona un plan para asignar' : 'Selecciona un cliente para asignar'}
        </p>
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Edit, Trash2, Sparkles } from 'lucide-react';

interface DetailPageHeaderProps {
  readonly id: string;
  readonly title: string;
  readonly isArchived: boolean;
  readonly isDeleting: boolean;
  readonly onDelete: () => void;
  readonly onModifyWithAI?: () => void;
}

export function DetailPageHeader({
  id,
  title,
  isArchived,
  isDeleting,
  onDelete,
  onModifyWithAI,
}: DetailPageHeaderProps) {
  return (
    <div className="flex items-center gap-4">
      <Link to="/app/nutrition">
        <Button
          variant="outline"
          size="icon"
          className="border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-purple-500"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
      </Link>
      <div className="flex-1">
        <div className="flex items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-white">{title}</h1>
          <Badge
            variant={isArchived ? 'secondary' : 'default'}
            className={
              isArchived
                ? 'bg-slate-700 text-slate-300'
                : 'bg-linear-to-r from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-500/30'
            }
          >
            {isArchived ? 'Archivado' : 'Activo'}
          </Badge>
        </div>
        <p className="text-slate-300 mt-1">Detalles del plan de nutrición</p>
      </div>
      <div className="flex gap-2">
        {onModifyWithAI && (
          <Button
            variant="outline"
            onClick={onModifyWithAI}
            className="border-orange-600/50 text-orange-400 hover:bg-orange-500/10 hover:text-orange-300 hover:border-orange-500"
          >
            <Sparkles className="h-4 w-4 mr-2" />
            Modificar con IA
          </Button>
        )}
        <Link to={`/app/nutrition/${id}/edit`}>
          <Button
            variant="outline"
            className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-purple-500"
          >
            <Edit className="h-4 w-4 mr-2" />
            Editar
          </Button>
        </Link>
        <Button
          variant="outline"
          onClick={onDelete}
          disabled={isDeleting}
          className="border-slate-600 text-red-400 hover:bg-red-500/10 hover:text-red-300 hover:border-red-500"
        >
          <Trash2 className="h-4 w-4 mr-2" />
          {isDeleting ? 'Eliminando...' : 'Eliminar'}
        </Button>
      </div>
    </div>
  );
}

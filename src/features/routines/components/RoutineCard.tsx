import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dumbbell, Calendar, Archive, ArchiveRestore, Trash2, User } from 'lucide-react';
import { Routine } from '@/types/models.types';
import { RoutineType } from '@/types/api.types';

interface RoutineCardProps {
  routine: Routine;
  onDelete: () => void;
  onArchive: () => void;
  onUnarchive: () => void;
  isDeleting: boolean;
  isArchiving: boolean;
  isUnarchiving: boolean;
}

export function RoutineCard({
  routine,
  onDelete,
  onArchive,
  onUnarchive,
  isDeleting,
  isArchiving,
  isUnarchiving
}: RoutineCardProps) {
  return (
    <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl hover:shadow-green-500/20 transition-all duration-300">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <Link to={`/app/routines/${routine.id}`}>
              <CardTitle className="text-white hover:text-green-400 transition-colors cursor-pointer">
                {routine.title}
              </CardTitle>
            </Link>
            <CardDescription className="mt-2 text-slate-300">
              {routine.description}
            </CardDescription>
            {routine.clientId && routine.client && (
              <div className="flex items-center gap-2 mt-2">
                <Badge className="bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  <User className="h-3 w-3 mr-1" />
                  Personalizada: {routine.client.firstName} {routine.client.lastName}
                </Badge>
              </div>
            )}
          </div>
          <Badge
            variant={routine.isArchived ? 'secondary' : 'default'}
            className={routine.isArchived ? 'bg-slate-700 text-slate-300' : 'bg-linear-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/30'}
          >
            {routine.type === RoutineType.TEMPLATE ? 'Plantilla' : 'Asignada'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm bg-slate-700/30 shadow-md p-3 rounded-lg">
            <span className="text-slate-300 flex items-center gap-2">
              <Dumbbell className="h-4 w-4 text-green-400" />
              Ejercicios
            </span>
            <span className="font-semibold text-white">{routine.exercises?.length ?? 0}</span>
          </div>

          {routine.durationWeeks && (
            <div className="flex items-center gap-2 text-sm text-slate-300 bg-slate-700/30 shadow-md p-3 rounded-lg">
              <Calendar className="h-4 w-4 text-green-400" />
              <span className="font-medium">{routine.durationWeeks} semanas</span>
            </div>
          )}

          <div className="h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>

          <div className="flex gap-2">
            <Link to={`/app/routines/${routine.id}/edit`} className="flex-1">
              <Button variant="outline" size="sm" className="w-full border-0 text-slate-300 hover:bg-slate-700 hover:text-white">
                Editar
              </Button>
            </Link>
            <Link to={`/app/routines/${routine.id}/assign`} className="flex-1">
              <Button variant="outline" size="sm" className="w-full border-0 text-slate-300 hover:bg-slate-700 hover:text-white">
                Asignar
              </Button>
            </Link>
            {!routine.isArchived ? (
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-400 hover:text-slate-300 hover:bg-slate-700/50"
                onClick={onArchive}
                disabled={isArchiving}
                title="Archivar"
              >
                <Archive className="h-4 w-4" />
              </Button>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                className="text-green-400 hover:text-green-300 hover:bg-green-500/10"
                onClick={onUnarchive}
                disabled={isUnarchiving}
                title="Restaurar"
              >
                <ArchiveRestore className="h-4 w-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
              onClick={onDelete}
              disabled={isDeleting}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

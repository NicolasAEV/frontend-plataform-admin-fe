import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Dumbbell, Apple, TrendingUp, CheckCircle2, Clock } from 'lucide-react';
import { ProgressRecord } from '@/types/models.types';
import { useMemo } from 'react';

interface TimelineEvent {
  id: string;
  date: Date;
  type: 'progress' | 'routine_start' | 'routine_end' | 'nutrition_start' | 'nutrition_end';
  title: string;
  description: string;
  data?: any;
}

interface ProgressTimelineCardProps {
  progressData: ProgressRecord[];
  routineHistory: any[];
  nutritionHistory: any[];
  isLoading: boolean;
}

export function ProgressTimelineCard({
  progressData,
  routineHistory,
  nutritionHistory,
  isLoading,
}: Readonly<ProgressTimelineCardProps>) {
  const timelineEvents = useMemo(() => {
    const events: TimelineEvent[] = [];

    // Agregar eventos de progreso
    progressData?.forEach((record) => {
      const details: string[] = [];
      if (record.weight) details.push(`Peso: ${record.weight}kg`);
      if (record.bodyFat) details.push(`Grasa: ${record.bodyFat}%`);
      if (record.muscleMass) details.push(`Músculo: ${record.muscleMass}kg`);

      events.push({
        id: `progress-${record.id}`,
        date: new Date(record.date),
        type: 'progress',
        title: 'Medición de Progreso',
        description: details.join(' • '),
        data: record,
      });
    });

    // Agregar eventos de rutinas
    routineHistory?.forEach((assignment) => {
      events.push({
        id: `routine-start-${assignment.id}`,
        date: new Date(assignment.startDate),
        type: 'routine_start',
        title: assignment.routine?.title || 'Rutina',
        description: `Inicio de rutina ${assignment.routine?.type ? `(${assignment.routine.type})` : ''}`,
        data: assignment,
      });

      if (assignment.endDate && assignment.status === 'COMPLETED') {
        events.push({
          id: `routine-end-${assignment.id}`,
          date: new Date(assignment.endDate),
          type: 'routine_end',
          title: assignment.routine?.title || 'Rutina',
          description: `Rutina completada ${assignment.routine?.durationWeeks ? `(${assignment.routine.durationWeeks} semanas)` : ''}`,
          data: assignment,
        });
      }
    });

    // Agregar eventos de nutrición
    nutritionHistory?.forEach((assignment) => {
      events.push({
        id: `nutrition-start-${assignment.id}`,
        date: new Date(assignment.startDate),
        type: 'nutrition_start',
        title: assignment.plan?.title || 'Plan Nutricional',
        description: `Inicio de plan ${assignment.plan?.targetCalories ? `(${assignment.plan.targetCalories} kcal/día)` : ''}`,
        data: assignment,
      });

      if (assignment.endDate && assignment.status === 'COMPLETED') {
        events.push({
          id: `nutrition-end-${assignment.id}`,
          date: new Date(assignment.endDate),
          type: 'nutrition_end',
          title: assignment.plan?.title || 'Plan Nutricional',
          description: 'Plan nutricional completado',
          data: assignment,
        });
      }
    });

    // Ordenar por fecha (más reciente primero)
    return events.sort((a, b) => b.date.getTime() - a.date.getTime());
  }, [progressData, routineHistory, nutritionHistory]);

  const getEventIcon = (type: TimelineEvent['type']) => {
    switch (type) {
      case 'progress':
        return <TrendingUp className="h-5 w-5 text-orange-400" />;
      case 'routine_start':
        return <Dumbbell className="h-5 w-5 text-blue-400" />;
      case 'routine_end':
        return <CheckCircle2 className="h-5 w-5 text-green-400" />;
      case 'nutrition_start':
        return <Apple className="h-5 w-5 text-purple-400" />;
      case 'nutrition_end':
        return <CheckCircle2 className="h-5 w-5 text-green-400" />;
      default:
        return <Calendar className="h-5 w-5 text-slate-400" />;
    }
  };

  const getEventColor = (type: TimelineEvent['type']) => {
    switch (type) {
      case 'progress':
        return 'border-orange-500/50 bg-orange-500/10';
      case 'routine_start':
        return 'border-blue-500/50 bg-blue-500/10';
      case 'routine_end':
        return 'border-green-500/50 bg-green-500/10';
      case 'nutrition_start':
        return 'border-purple-500/50 bg-purple-500/10';
      case 'nutrition_end':
        return 'border-green-500/50 bg-green-500/10';
      default:
        return 'border-slate-700 bg-slate-800/50';
    }
  };

  const getEventBadge = (type: TimelineEvent['type']) => {
    switch (type) {
      case 'progress':
        return <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/30">Medición</Badge>;
      case 'routine_start':
        return <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">Rutina</Badge>;
      case 'routine_end':
        return <Badge className="bg-green-500/20 text-green-300 border-green-500/30">Completado</Badge>;
      case 'nutrition_start':
        return <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">Nutrición</Badge>;
      case 'nutrition_end':
        return <Badge className="bg-green-500/20 text-green-300 border-green-500/30">Completado</Badge>;
      default:
        return null;
    }
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const formatRelativeDate = (date: Date) => {
    const now = new Date();
    const diffTime = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Hoy';
    if (diffDays === 1) return 'Ayer';
    if (diffDays < 7) return `Hace ${diffDays} días`;
    if (diffDays < 30) return `Hace ${Math.floor(diffDays / 7)} semanas`;
    if (diffDays < 365) return `Hace ${Math.floor(diffDays / 30)} meses`;
    return `Hace ${Math.floor(diffDays / 365)} años`;
  };

  if (isLoading) {
    return (
      <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl border-0">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Línea de Tiempo
          </CardTitle>
          <CardDescription className="text-slate-300">
            Cargando historial del cliente...
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (timelineEvents.length === 0) {
    return (
      <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl border-0">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Clock className="h-5 w-5" />
            Línea de Tiempo
          </CardTitle>
          <CardDescription className="text-slate-300">
            Historial completo de eventos del cliente
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-slate-400 text-sm text-center py-8">
            No hay eventos registrados. Los eventos aparecerán aquí cuando se asignen rutinas, planes nutricionales o se registren mediciones.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl border-0">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Línea de Tiempo
        </CardTitle>
        <CardDescription className="text-slate-300">
          Historial completo de eventos del cliente ({timelineEvents.length} eventos)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500/50 via-purple-500/50 to-transparent" />

          {/* Events */}
          <div className="space-y-4">
            {timelineEvents.map((event, index) => (
              <div key={event.id} className="relative pl-14">
                {/* Icon circle */}
                <div className="absolute left-0 top-1 bg-slate-800 rounded-full p-2 border-2 border-slate-700 shadow-lg">
                  {getEventIcon(event.type)}
                </div>

                {/* Event card */}
                <div className={`border rounded-lg p-4 transition-all hover:shadow-lg ${getEventColor(event.type)}`}>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        {getEventBadge(event.type)}
                        <span className="text-xs text-slate-400">{formatRelativeDate(event.date)}</span>
                      </div>
                      <h4 className="font-semibold text-white text-sm">{event.title}</h4>
                    </div>
                    <span className="text-xs text-slate-500 whitespace-nowrap">
                      {formatDate(event.date)}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300">{event.description}</p>

                  {/* Additional details for progress */}
                  {event.type === 'progress' && event.data && (
                    <div className="mt-3 pt-3 border-t border-slate-700/50">
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                        {event.data.chest && (
                          <div>
                            <span className="text-slate-500">Pecho:</span>{' '}
                            <span className="text-slate-300">{event.data.chest}cm</span>
                          </div>
                        )}
                        {event.data.waist && (
                          <div>
                            <span className="text-slate-500">Cintura:</span>{' '}
                            <span className="text-slate-300">{event.data.waist}cm</span>
                          </div>
                        )}
                        {event.data.hips && (
                          <div>
                            <span className="text-slate-500">Cadera:</span>{' '}
                            <span className="text-slate-300">{event.data.hips}cm</span>
                          </div>
                        )}
                        {event.data.arms && (
                          <div>
                            <span className="text-slate-500">Brazos:</span>{' '}
                            <span className="text-slate-300">{event.data.arms}cm</span>
                          </div>
                        )}
                        {event.data.legs && (
                          <div>
                            <span className="text-slate-500">Piernas:</span>{' '}
                            <span className="text-slate-300">{event.data.legs}cm</span>
                          </div>
                        )}
                      </div>
                      {event.data.notes && (
                        <p className="mt-2 text-xs text-slate-400 italic">"{event.data.notes}"</p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

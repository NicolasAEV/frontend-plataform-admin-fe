import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GeneratedRoutinePlan } from '@/api/chat/chat.api';

interface RoutinePlanViewProps {
  plan: GeneratedRoutinePlan;
}

export function RoutinePlanView({ plan }: RoutinePlanViewProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <h3 className="text-2xl font-bold text-white">{plan.title}</h3>
          {plan.type && (
            <Badge className="bg-purple-500/20 text-purple-400">
              {plan.type}
            </Badge>
          )}
        </div>
        <p className="text-slate-300">{plan.description}</p>
        {plan.durationWeeks && (
          <p className="text-sm text-slate-400">
            Duración: {plan.durationWeeks} semanas
          </p>
        )}
        {plan.summary && (
          <div className="bg-slate-700/30 rounded-lg p-4 mt-4">
            <p className="text-slate-300 text-sm">{plan.summary}</p>
          </div>
        )}
      </div>

      {/* Days */}
      <div className="space-y-4">
        {plan.days.map((day, dayIndex) => (
          <Card key={dayIndex} className="bg-slate-700/30">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-purple-400">
                {day.dayName}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-600">
                      <th className="text-left py-2 text-slate-400 font-medium">
                        Ejercicio
                      </th>
                      <th className="text-center py-2 text-slate-400 font-medium">
                        Series
                      </th>
                      <th className="text-center py-2 text-slate-400 font-medium">
                        Repeticiones
                      </th>
                      <th className="text-center py-2 text-slate-400 font-medium">
                        Descanso
                      </th>
                      <th className="text-left py-2 text-slate-400 font-medium">
                        Músculos
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {day.exercises.map((exercise, exIndex) => (
                      <tr
                        key={exIndex}
                        className="border-b border-slate-700/50 last:border-0"
                      >
                        <td className="py-3 text-white font-medium">
                          {exercise.name}
                        </td>
                        <td className="py-3 text-center text-slate-300">
                          {exercise.sets}
                        </td>
                        <td className="py-3 text-center text-slate-300">
                          {exercise.repsScheme}
                        </td>
                        <td className="py-3 text-center text-slate-300">
                          {exercise.restSeconds
                            ? `${exercise.restSeconds}s`
                            : '-'}
                        </td>
                        <td className="py-3">
                          <div className="flex flex-wrap gap-1">
                            {exercise.muscleGroups?.map((muscle, i) => (
                              <Badge
                                key={i}
                                variant="outline"
                                className="text-xs border-slate-600 text-slate-400"
                              >
                                {muscle}
                              </Badge>
                            ))}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {day.exercises.some((e) => e.notes) && (
                <div className="mt-4 space-y-2">
                  {day.exercises
                    .filter((e) => e.notes)
                    .map((ex, i) => (
                      <p key={i} className="text-xs text-slate-400">
                        <span className="font-medium">{ex.name}:</span>{' '}
                        {ex.notes}
                      </p>
                    ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

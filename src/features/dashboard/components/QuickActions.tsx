import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { Users, Dumbbell, UtensilsCrossed } from 'lucide-react';

/**
 * Quick Actions - Presentational Component
 *
 * Responsibilities:
 * - Render quick action links
 * - Display action cards with icons and descriptions
 *
 * Does NOT handle:
 * - Navigation logic (uses Link component)
 * - Business logic
 * - Data fetching
 */

export function QuickActions() {
  const actions = [
    {
      to: '/app/clients',
      title: 'Añadir Nuevo Cliente',
      description: 'Crear un perfil de cliente nuevo',
      icon: Users,
      bgGradient: 'bg-linear-to-br from-orange-500 to-orange-600',
      shadowColor: 'shadow-orange-500/30',
      hoverShadow: 'hover:shadow-orange-500/20',
    },
    {
      to: '/app/routines',
      title: 'Crear Rutina',
      description: 'Diseñar una nueva rutina de entrenamiento',
      icon: Dumbbell,
      bgGradient: 'bg-linear-to-br from-green-500 to-green-600',
      shadowColor: 'shadow-green-500/30',
      hoverShadow: 'hover:shadow-green-500/20',
    },
    {
      to: '/app/nutrition',
      title: 'Crear Plan Nutricional',
      description: 'Diseñar un plan de comidas con macros',
      icon: UtensilsCrossed,
      bgGradient: 'bg-linear-to-br from-blue-500 to-blue-600',
      shadowColor: 'shadow-blue-500/30',
      hoverShadow: 'hover:shadow-blue-500/20',
    },
  ];

  return (
    <Card>
      <CardHeader className="relative pb-6">
        {/* Glassmorphism bottom divider */}
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
        <CardTitle>Acciones Rápidas</CardTitle>
        <CardDescription>Tareas comunes y accesos directos</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.to}
                to={action.to}
                className={`flex items-center gap-3 p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 hover:shadow-lg ${action.hoverShadow} transition-all duration-300 group`}
              >
                <div
                  className={`${action.bgGradient} p-2 rounded-lg shadow-lg ${action.shadowColor} group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{action.title}</p>
                  <p className="text-xs text-slate-400">{action.description}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}

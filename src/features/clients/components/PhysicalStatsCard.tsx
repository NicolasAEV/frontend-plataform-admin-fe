import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Ruler, Weight, Target } from 'lucide-react';
import { Client } from '@/types/models.types';

interface PhysicalStatsCardProps {
  client: Client;
}

export function PhysicalStatsCard({ client }: PhysicalStatsCardProps) {
  return (
    <Card className="group hover:shadow-orange-500/20 transition-all duration-300">
      <CardHeader className="relative pb-6">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
        <CardTitle>Physical Stats</CardTitle>
        <CardDescription>Current measurements</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {client.height && (
          <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300">
            <div className="w-12 h-12 bg-linear-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30 shrink-0">
              <Ruler className="h-6 w-6 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-300 mb-0.5">Height</p>
              <p className="text-base text-white">{client.height} cm</p>
            </div>
          </div>
        )}

        {client.weight && (
          <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300">
            <div className="w-12 h-12 bg-linear-to-br from-pink-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg shadow-pink-500/30 shrink-0">
              <Weight className="h-6 w-6 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-300 mb-0.5">Weight</p>
              <p className="text-base text-white">{client.weight} kg</p>
            </div>
          </div>
        )}

        {client.goals && (
          <div className="flex items-start gap-4 p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300">
            <div className="w-12 h-12 bg-linear-to-br from-amber-500 to-amber-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/30 shrink-0">
              <Target className="h-6 w-6 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-300 mb-0.5">Goals</p>
              <p className="text-base text-white leading-relaxed">{client.goals}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

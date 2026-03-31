import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone, Calendar } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { Client } from '@/types/models.types';

interface PersonalInfoCardProps {
  client: Client;
}

export function PersonalInfoCard({ client }: PersonalInfoCardProps) {
  return (
    <Card className="group hover:shadow-blue-500/20 transition-all duration-300">
      <CardHeader className="relative pb-6">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
        <CardTitle>Personal Information</CardTitle>
        <CardDescription>Contact and basic details</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300">
          <div className="w-12 h-12 bg-linear-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 shrink-0">
            <Mail className="h-6 w-6 text-white" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-300 mb-0.5">Email</p>
            <p className="text-base text-white truncate">{client.email}</p>
          </div>
        </div>

        {client.phone && (
          <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300">
            <div className="w-12 h-12 bg-linear-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30 shrink-0">
              <Phone className="h-6 w-6 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-300 mb-0.5">Phone</p>
              <p className="text-base text-white">{client.phone}</p>
            </div>
          </div>
        )}

        {client.dateOfBirth && (
          <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300">
            <div className="w-12 h-12 bg-linear-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30 shrink-0">
              <Calendar className="h-6 w-6 text-white" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-slate-300 mb-0.5">Date of Birth</p>
              <p className="text-base text-white">
                {formatDate(client.dateOfBirth)}
              </p>
            </div>
          </div>
        )}

        <div className="pt-4 relative">
          <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
          <p className="text-xs text-slate-400 text-center">
            Member since {formatDate(client.createdAt)}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

import { useState } from 'react';
import { useClients, useCreateClient, useAddProgress, useActivateClient, useDeactivateClient } from '../hooks/useClients';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Plus, Search, Mail, Phone, User, CheckCircle, XCircle, Ruler } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CreateClientSchema } from '@/lib/schemas/client.schema';
import { useToast } from '@/contexts/ToastContext';

// Schema extendido para incluir medidas iniciales
const CreateClientWithMeasurementsSchema = CreateClientSchema.extend({
  initialMeasurements: z.object({
    chest: z.number().positive().optional().or(z.literal('')),
    biceps: z.number().positive().optional().or(z.literal('')),
    waist: z.number().positive().optional().or(z.literal('')),
    hips: z.number().positive().optional().or(z.literal('')),
    quads: z.number().positive().optional().or(z.literal('')),
    calves: z.number().positive().optional().or(z.literal('')),
  }).optional(),
});

type CreateClientWithMeasurementsDto = z.infer<typeof CreateClientWithMeasurementsSchema>;

export function ClientsPage() {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showMeasurements, setShowMeasurements] = useState(false);

  const { data, isLoading } = useClients(page, 10);
  const createMutation = useCreateClient();
  const addProgressMutation = useAddProgress();
  const activateMutation = useActivateClient();
  const deactivateMutation = useDeactivateClient();
  const toast = useToast();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CreateClientWithMeasurementsDto>({
    resolver: zodResolver(CreateClientWithMeasurementsSchema),
  });

  const onSubmit = async (formData: CreateClientWithMeasurementsDto) => {
    const { initialMeasurements, ...clientData } = formData;
    
    createMutation.mutate(clientData, {
      onSuccess: (newClient) => {
        // Si hay medidas iniciales, crear un registro de progreso
        const hasMeasurements = initialMeasurements && Object.values(initialMeasurements).some(v => v !== '' && v !== undefined);
        
        if (hasMeasurements && newClient?.id) {
          const measurements: Record<string, number> = {};
          for (const [key, value] of Object.entries(initialMeasurements)) {
            if (value !== '' && value !== undefined) {
              measurements[key] = Number(value);
            }
          }

          addProgressMutation.mutate({
            clientId: newClient.id,
            recordDate: new Date().toISOString().split('T')[0],
            weight: clientData.weight,
            measurements,
            notes: 'Medidas iniciales al registrar cliente',
          });
        }

        setShowCreateForm(false);
        setShowMeasurements(false);
        reset();
      },
    });
  };

  const filteredClients = data?.data.filter((client) =>
    `${client.firstName} ${client.lastName} ${client.email}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header - Mobile Responsive */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">Clientes</h1>
            <p className="text-slate-300 text-sm sm:text-base mt-2">
              Gestiona tu cartera de clientes y sigue su progreso
            </p>
          </div>
          <Button
            onClick={() => setShowCreateForm(!showCreateForm)}
            size="sm"
            className="bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-xl shadow-orange-500/40 w-full sm:w-auto whitespace-nowrap"
          >
            <Plus className="h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">Añadir Cliente</span>
          </Button>
        </div>

        {/* Create Client Form */}
        {showCreateForm && (
          <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl">
            <CardHeader>
              <CardTitle className="text-white text-xl">Añadir Nuevo Cliente</CardTitle>
              <CardDescription className="text-slate-300">Crea un perfil para un nuevo cliente</CardDescription>
            </CardHeader>
            <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Información básica */}
              <div>
                <h3 className="text-white font-medium mb-3 flex items-center gap-2">
                  <User className="h-4 w-4 text-orange-400" />
                  Información Personal
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName" className="text-slate-300">Nombre *</Label>
                    <Input id="firstName" {...register('firstName')} className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-orange-500/50" />
                    {errors.firstName && (
                      <p className="text-sm text-red-400">{errors.firstName.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lastName" className="text-slate-300">Apellido *</Label>
                    <Input id="lastName" {...register('lastName')} className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-orange-500/50" />
                    {errors.lastName && (
                      <p className="text-sm text-red-400">{errors.lastName.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-slate-300">Email *</Label>
                    <Input id="email" type="email" {...register('email')} className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-orange-500/50" />
                    {errors.email && (
                      <p className="text-sm text-red-400">{errors.email.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-slate-300">Teléfono</Label>
                    <Input id="phone" {...register('phone')} className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-orange-500/50" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth" className="text-slate-300">Fecha de Nacimiento</Label>
                    <Input 
                      id="dateOfBirth" 
                      type="date" 
                      {...register('dateOfBirth')} 
                      className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-orange-500/50" 
                    />
                  </div>
                </div>
              </div>

              {/* Medidas básicas */}
              <div>
                <h3 className="text-white font-medium mb-3 flex items-center gap-2">
                  <Ruler className="h-4 w-4 text-orange-400" />
                  Medidas Básicas
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="height" className="text-slate-300">Altura (cm)</Label>
                    <Input
                      id="height"
                      type="number"
                      {...register('height', { valueAsNumber: true })}
                      className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-orange-500/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weight" className="text-slate-300">Peso (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      step="0.1"
                      {...register('weight', { valueAsNumber: true })}
                      className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-orange-500/50"
                    />
                  </div>
                </div>
              </div>

              {/* Medidas corporales iniciales */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-white font-medium flex items-center gap-2">
                    <Ruler className="h-4 w-4 text-orange-400" />
                    Medidas Corporales Iniciales
                  </h3>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowMeasurements(!showMeasurements)}
                    className="text-orange-400 hover:text-orange-300 hover:bg-slate-700/50"
                  >
                    {showMeasurements ? 'Ocultar medidas' : 'Agregar medidas'}
                  </Button>
                </div>
                
                {showMeasurements && (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 p-4 bg-slate-700/30 rounded-xl">
                    <div className="space-y-2">
                      <Label htmlFor="measurement-chest" className="text-slate-300 text-sm">Pecho (cm)</Label>
                      <Input
                        id="measurement-chest"
                        type="number"
                        step="0.1"
                        {...register('initialMeasurements.chest', { valueAsNumber: true })}
                        className="bg-slate-600/50 border-0 text-white focus:ring-2 focus:ring-orange-500/50"
                        placeholder="0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="measurement-biceps" className="text-slate-300 text-sm">Bíceps (cm)</Label>
                      <Input
                        id="measurement-biceps"
                        type="number"
                        step="0.1"
                        {...register('initialMeasurements.biceps', { valueAsNumber: true })}
                        className="bg-slate-600/50 border-0 text-white focus:ring-2 focus:ring-orange-500/50"
                        placeholder="0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="measurement-waist" className="text-slate-300 text-sm">Cintura (cm)</Label>
                      <Input
                        id="measurement-waist"
                        type="number"
                        step="0.1"
                        {...register('initialMeasurements.waist', { valueAsNumber: true })}
                        className="bg-slate-600/50 border-0 text-white focus:ring-2 focus:ring-orange-500/50"
                        placeholder="0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="measurement-hips" className="text-slate-300 text-sm">Cadera (cm)</Label>
                      <Input
                        id="measurement-hips"
                        type="number"
                        step="0.1"
                        {...register('initialMeasurements.hips', { valueAsNumber: true })}
                        className="bg-slate-600/50 border-0 text-white focus:ring-2 focus:ring-orange-500/50"
                        placeholder="0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="measurement-quads" className="text-slate-300 text-sm">Cuádriceps (cm)</Label>
                      <Input
                        id="measurement-quads"
                        type="number"
                        step="0.1"
                        {...register('initialMeasurements.quads', { valueAsNumber: true })}
                        className="bg-slate-600/50 border-0 text-white focus:ring-2 focus:ring-orange-500/50"
                        placeholder="0"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="measurement-calves" className="text-slate-300 text-sm">Gemelos (cm)</Label>
                      <Input
                        id="measurement-calves"
                        type="number"
                        step="0.1"
                        {...register('initialMeasurements.calves', { valueAsNumber: true })}
                        className="bg-slate-600/50 border-0 text-white focus:ring-2 focus:ring-orange-500/50"
                        placeholder="0"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Objetivos y notas */}
              <div>
                <h3 className="text-white font-medium mb-3">Objetivos y Notas</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="goals" className="text-slate-300">Objetivos</Label>
                    <Textarea
                      id="goals"
                      {...register('goals')}
                      placeholder="Ej: Perder peso, ganar masa muscular..."
                      className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-orange-500/50 min-h-[100px]"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="medicalNotes" className="text-slate-300">Notas Médicas</Label>
                    <Textarea
                      id="medicalNotes"
                      {...register('medicalNotes')}
                      placeholder="Lesiones, alergias, condiciones médicas..."
                      className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-orange-500/50 min-h-[100px]"
                    />
                  </div>
                </div>
              </div>

                <div className="flex gap-3 justify-end pt-4 border-t border-slate-700/50">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setShowCreateForm(false);
                      setShowMeasurements(false);
                      reset();
                    }}
                    className="border-0 text-slate-300 hover:bg-slate-700 hover:text-white"
                  >
                    Cancelar
                  </Button>
                  <Button 
                    type="submit" 
                    disabled={createMutation.isPending || addProgressMutation.isPending} 
                    className="bg-linear-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg shadow-orange-500/40"
                  >
                    {createMutation.isPending || addProgressMutation.isPending ? 'Creando...' : 'Crear Cliente'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Buscar clientes..."
            className="pl-10 bg-slate-800/70 backdrop-blur border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-orange-500/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Clients Grid */}
        {isLoading && (
          <div className="text-center py-12">
            <p className="text-slate-300">Cargando clientes...</p>
          </div>
        )}

        {!isLoading && filteredClients?.length === 0 && (
          <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl">
            <CardContent className="text-center py-12">
              <User className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <p className="text-slate-300">No se encontraron clientes</p>
            </CardContent>
          </Card>
        )}

        {!isLoading && filteredClients && filteredClients.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredClients.map((client) => (
              <Card key={client.id} className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl hover:shadow-orange-500/20 transition-all duration-300 h-full">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <Link to={`/app/clients/${client.id}`} className="flex-1">
                      <CardTitle className="text-lg text-white hover:text-orange-400 transition-colors">
                        {client.firstName} {client.lastName}
                      </CardTitle>
                    </Link>
                    <Badge
                      variant={client.isActive ? 'default' : 'secondary'}
                      className={client.isActive ? 'bg-linear-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30' : 'bg-slate-700 text-slate-300'}
                    >
                      {client.isActive ? 'Activo' : 'Inactivo'}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-slate-300">
                    <Mail className="h-4 w-4 text-slate-400" />
                    <span className="truncate">{client.email}</span>
                  </div>
                  {client.phone && (
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                      <Phone className="h-4 w-4 text-slate-400" />
                      <span>{client.phone}</span>
                    </div>
                  )}
                  {client.weight && client.height && (
                    <div className="flex gap-4 text-sm mt-4 pt-4 relative">
                      {/* Glassmorphism divider */}
                      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/40 to-transparent"></div>
                      <div>
                        <p className="text-slate-400">Peso</p>
                        <p className="font-medium text-white">{client.weight} kg</p>
                      </div>
                      <div>
                        <p className="text-slate-400">Altura</p>
                        <p className="font-medium text-white">{client.height} cm</p>
                      </div>
                    </div>
                  )}

                  {/* Action buttons */}
                  <div className="pt-4 mt-4 relative">
                    <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/40 to-transparent"></div>
                    {client.isActive ? (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={async (e) => {
                          e.preventDefault();
                          const confirmed = await toast.confirm({
                            title: 'Desactivar Cliente',
                            message: `¿Estás seguro de que deseas desactivar a ${client.firstName} ${client.lastName}?`,
                            confirmLabel: 'Desactivar',
                            cancelLabel: 'Cancelar',
                            variant: 'danger',
                          });
                          if (confirmed) {
                            deactivateMutation.mutate(client.id);
                          }
                        }}
                        disabled={deactivateMutation.isPending}
                        className="w-full border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-red-500"
                      >
                        <XCircle className="h-4 w-4 mr-2" />
                        {deactivateMutation.isPending ? 'Desactivando...' : 'Desactivar Cliente'}
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.preventDefault();
                          activateMutation.mutate(client.id);
                        }}
                        disabled={activateMutation.isPending}
                        className="w-full border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-green-500"
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        {activateMutation.isPending ? 'Activando...' : 'Activar Cliente'}
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Pagination */}
        {data && data.totalPages > 1 && (
          <div className="flex justify-center gap-2">
            <Button
              variant="outline"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-orange-500"
            >
              Anterior
            </Button>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-300">
                Página {page} de {data.totalPages}
              </span>
            </div>
            <Button
              variant="outline"
              onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
              disabled={page === data.totalPages}
              className="border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-orange-500"
            >
              Siguiente
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

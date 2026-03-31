import { useState } from 'react';
import { useRoutines, useCreateRoutine, useDeleteRoutine, useArchiveRoutine, useUnarchiveRoutine } from '../hooks/useRoutines';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Plus, Search, Dumbbell, Archive } from 'lucide-react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CreateRoutineSchema, CreateRoutineDto } from '@/lib/schemas/routine.schema';
import { RoutineType } from '@/types/api.types';
import { RoutineCard, RoutineFormCard } from '../components';
import { useToast } from '@/contexts/ToastContext';

type ArchiveFilter = 'all' | 'active' | 'archived';

export function RoutinesPage() {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [archiveFilter, setArchiveFilter] = useState<ArchiveFilter>('active');

  const { data, isLoading } = useRoutines(page, 10, archiveFilter);
  const createMutation = useCreateRoutine();
  const deleteMutation = useDeleteRoutine();
  const archiveMutation = useArchiveRoutine();
  const unarchiveMutation = useUnarchiveRoutine();
  const toast = useToast();

  const form = useForm<CreateRoutineDto>({
    resolver: zodResolver(CreateRoutineSchema),
    defaultValues: {
      type: RoutineType.TEMPLATE,
      exercises: [
        {
          name: '',
          sets: 3,
          repsScheme: '',
          orderIndex: 0,
        },
      ],
    },
  });

  const fieldArray = useFieldArray({
    control: form.control,
    name: 'exercises',
  });

  const onSubmit = (formData: CreateRoutineDto) => {
    createMutation.mutate(formData, {
      onSuccess: () => {
        setShowCreateForm(false);
        form.reset();
      },
    });
  };

  const handleDelete = async (id: string) => {
    const confirmed = await toast.confirm({
      title: 'Eliminar Rutina',
      message: '¿Estás seguro de que deseas eliminar esta rutina? Esta acción no se puede deshacer.',
      confirmLabel: 'Eliminar',
      cancelLabel: 'Cancelar',
      variant: 'danger',
    });
    if (confirmed) {
      deleteMutation.mutate(id);
    }
  };

  const handleArchive = async (id: string) => {
    const confirmed = await toast.confirm({
      title: 'Archivar Rutina',
      message: '¿Archivar esta rutina? Podrás verla en la sección de archivadas.',
      confirmLabel: 'Archivar',
      cancelLabel: 'Cancelar',
      variant: 'warning',
    });
    if (confirmed) {
      archiveMutation.mutate(id);
    }
  };

  const handleUnarchive = async (id: string) => {
    const confirmed = await toast.confirm({
      title: 'Restaurar Rutina',
      message: '¿Restaurar esta rutina? Volverá a aparecer en la lista de activas.',
      confirmLabel: 'Restaurar',
      cancelLabel: 'Cancelar',
      variant: 'info',
    });
    if (confirmed) {
      unarchiveMutation.mutate(id);
    }
  };

  const filteredRoutines = data?.data
    .filter((routine) => routine.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header - Mobile Responsive */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">Rutinas de Entrenamiento</h1>
            <p className="text-slate-300 text-sm sm:text-base mt-2">
              Crea y gestiona programas de entrenamiento para tus clientes
            </p>
          </div>
          <div className="flex gap-2 sm:gap-3 flex-wrap sm:flex-nowrap">
            {/* Filter Buttons - Responsive */}
            <div className="flex rounded-lg overflow-hidden border border-slate-600 w-full sm:w-auto">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setArchiveFilter('active')}
                className={`rounded-none border-0 flex-1 sm:flex-initial ${archiveFilter === 'active' ? 'bg-green-500/20 text-green-400' : 'text-slate-300 hover:bg-slate-700 hover:text-white'}`}
              >
                <span className="text-xs sm:text-sm">Activas</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setArchiveFilter('archived')}
                className={`rounded-none border-0 border-x border-slate-600 flex-1 sm:flex-initial ${archiveFilter === 'archived' ? 'bg-green-500/20 text-green-400' : 'text-slate-300 hover:bg-slate-700 hover:text-white'}`}
              >
                <Archive className="h-3 w-3 sm:h-4 sm:w-4 sm:mr-1" />
                <span className="hidden sm:inline text-xs sm:text-sm">Archivadas</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setArchiveFilter('all')}
                className={`rounded-none border-0 flex-1 sm:flex-initial ${archiveFilter === 'all' ? 'bg-green-500/20 text-green-400' : 'text-slate-300 hover:bg-slate-700 hover:text-white'}`}
              >
                <span className="text-xs sm:text-sm">Todas</span>
              </Button>
            </div>
            <Button
              onClick={() => setShowCreateForm(!showCreateForm)}
              size="sm"
              className="bg-linear-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-xl shadow-green-500/40 w-full sm:w-auto whitespace-nowrap"
            >
              <Plus className="h-4 w-4 sm:mr-2" />
              <span className="hidden sm:inline">Crear Rutina</span>
            </Button>
          </div>
        </div>

        {showCreateForm && (
          <RoutineFormCard
            form={form}
            fieldArray={fieldArray}
            onSubmit={onSubmit}
            onCancel={() => {
              setShowCreateForm(false);
              form.reset();
            }}
            isSubmitting={createMutation.isPending}
          />
        )}

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input
            placeholder="Buscar rutinas..."
            className="pl-10 bg-slate-800/70 backdrop-blur border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-green-500/50"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {isLoading && (
          <div className="text-center py-12">
            <p className="text-slate-300">Cargando rutinas...</p>
          </div>
        )}

        {!isLoading && filteredRoutines?.length === 0 && (
          <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl">
            <CardContent className="text-center py-12">
              <Dumbbell className="h-12 w-12 text-green-400 mx-auto mb-4" />
              <p className="text-slate-300">No se encontraron rutinas</p>
            </CardContent>
          </Card>
        )}

        {!isLoading && filteredRoutines && filteredRoutines.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredRoutines?.map((routine) => (
              <RoutineCard
                key={routine.id}
                routine={routine}
                onDelete={() => handleDelete(routine.id)}
                onArchive={() => handleArchive(routine.id)}
                onUnarchive={() => handleUnarchive(routine.id)}
                isDeleting={deleteMutation.isPending}
                isArchiving={archiveMutation.isPending}
                isUnarchiving={unarchiveMutation.isPending}
              />
            ))}
          </div>
        )}

        {data && data.totalPages > 1 && (
          <div className="flex justify-center gap-2">
            <Button
              variant="outline"
              className="border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-green-500"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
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
              className="border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-green-500"
              onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
              disabled={page === data.totalPages}
            >
              Siguiente
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}

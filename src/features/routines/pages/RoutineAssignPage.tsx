import {
  useParams,
  useNavigate,
  Link,
  useSearchParams,
} from "react-router-dom";
import {
  useRoutine,
  useAssignRoutine,
  useRoutines,
} from "../hooks/useRoutines";
import { useClients, useClient } from "@/features/clients/hooks/useClients";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  UserPlus,
  Dumbbell,
  Search,
  Mail,
  Calendar,
  User,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AssignRoutineSchema,
  AssignRoutineDto,
} from "@/lib/schemas/routine.schema";
import { useState, useEffect } from "react";

export function RoutineAssignPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const clientIdFromQuery = searchParams.get("clientId");
  const navigate = useNavigate();

  // Fetch routine if ID is provided
  const { data: routine, isLoading: loadingRoutine } = useRoutine(id!);

  // Fetch all routines if coming from client page
  const { data: routinesData, isLoading: loadingRoutines } = useRoutines(
    1,
    100,
  );

  // Fetch client if ID is in query params
  const { data: client, isLoading: loadingClient } = useClient(
    clientIdFromQuery!,
  );

  // Fetch all clients if coming from routine page
  const { data: clientsData, isLoading: loadingClients } = useClients(1, 100);

  const assignMutation = useAssignRoutine();
  const [searchTerm, setSearchTerm] = useState("");
  const [routineSearchTerm, setRoutineSearchTerm] = useState("");
  const [selectedClientId, setSelectedClientId] = useState<string>(
    clientIdFromQuery || "",
  );
  const [selectedRoutineId, setSelectedRoutineId] = useState<string>(id || "");

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm({
    resolver: zodResolver(AssignRoutineSchema),
    defaultValues: {
      routineId: id,
      clientId: clientIdFromQuery || undefined,
      weeklyFrequency: 3,
    },
  });

  // Log errors when they change
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      console.error("❌ Form validation errors:", errors);
    }
  }, [errors]);

  // Update form when selections change
  useEffect(() => {
    if (clientIdFromQuery) {
      setSelectedClientId(clientIdFromQuery);
      setValue("clientId", clientIdFromQuery);
    }
  }, [clientIdFromQuery, setValue]);

  useEffect(() => {
    if (id) {
      setSelectedRoutineId(id);
      setValue("routineId", id);
    }
  }, [id, setValue]);

  const onSubmit = (formData: any) => {
    console.log("📝 Form data submitted:", formData);
    console.log("👤 Selected client ID:", selectedClientId);
    console.log("💪 Selected routine ID:", selectedRoutineId);
    
    // Clean up empty strings for optional fields
    const cleanedData: AssignRoutineDto = {
      ...formData,
      routineId: selectedRoutineId || formData.routineId,
      clientId: selectedClientId || formData.clientId,
      endDate: formData.endDate || undefined,
      notes: formData.notes || undefined,
      weeklyFrequency: formData.weeklyFrequency || 3,
      recommendedDays: formData.recommendedDays || undefined,
    };

    console.log("🧹 Cleaned data for API:", cleanedData);

    assignMutation.mutate(cleanedData, {
      onSuccess: (data) => {
        console.log("✅ Assignment successful:", data);
        if (clientIdFromQuery) {
          navigate(`/app/clients/${clientIdFromQuery}`);
        } else {
          navigate("/app/routines");
        }
      },
      onError: (error) => {
        console.error("❌ Assignment error:", error);
      },
    });
  };

  const handleClientSelect = (clientId: string) => {
    setSelectedClientId(clientId);
    setValue("clientId", clientId);
  };

  const handleRoutineSelect = (routineId: string) => {
    setSelectedRoutineId(routineId);
    setValue("routineId", routineId);
  };

  const filteredClients = clientsData?.data
    ?.filter((client) => client.isActive)
    .filter((client) =>
      `${client.firstName} ${client.lastName} ${client.email}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase()),
    );

  const filteredRoutines = routinesData?.data
    ?.filter((r) => !r.isArchived)
    .filter((r) =>
      `${r.title} ${r.description || ""}`
        .toLowerCase()
        .includes(routineSearchTerm.toLowerCase()),
    );

  const selectedRoutine = selectedRoutineId
    ? routine || routinesData?.data?.find((r) => r.id === selectedRoutineId)
    : null;

  const isLoading =
    loadingRoutine || loadingClient || loadingRoutines || loadingClients;

  if (isLoading) {
    return (
      <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center py-12">
          <p className="text-slate-300">Cargando...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link
            to={
              clientIdFromQuery
                ? `/app/clients/${clientIdFromQuery}`
                : "/app/routines"
            }
          >
            <Button
              variant="outline"
              size="icon"
              className="border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white hover:border-green-500"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Asignar Rutina
            </h1>
            <p className="text-slate-300 mt-1">
              {clientIdFromQuery
                ? "Selecciona una rutina para asignar"
                : "Selecciona un cliente para asignar"}
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Summary Card - shows selected routine or client */}
          <Card className="lg:col-span-1 bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl">
            <CardHeader className="relative pb-6">
              <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 ${clientIdFromQuery ? "bg-linear-to-br from-orange-500 to-orange-600 shadow-lg shadow-orange-500/30" : "bg-linear-to-br from-green-500 to-green-600 shadow-lg shadow-green-500/30"} rounded-xl flex items-center justify-center`}
                >
                  {clientIdFromQuery ? (
                    <User className="h-6 w-6 text-white" />
                  ) : (
                    <Dumbbell className="h-6 w-6 text-white" />
                  )}
                </div>
                <div>
                  <CardTitle className="text-lg">
                    {clientIdFromQuery ? "Cliente" : "Rutina a Asignar"}
                  </CardTitle>
                  <CardDescription>
                    {clientIdFromQuery
                      ? "Información del cliente"
                      : "Resumen de la rutina"}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {clientIdFromQuery && client ? (
                <>
                  <div>
                    <h3 className="font-semibold text-white text-lg mb-2">
                      {client.firstName} {client.lastName}
                    </h3>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-slate-300">
                        <Mail className="h-4 w-4 text-orange-400" />
                        <span>{client.email}</span>
                      </div>
                    </div>
                  </div>
                  <div className="pt-3 relative">
                    <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
                    <Badge className="bg-orange-500/20 text-orange-300 border border-orange-500/30">
                      {client.isActive ? "Activo" : "Inactivo"}
                    </Badge>
                  </div>
                </>
              ) : selectedRoutine ? (
                <>
                  <div>
                    <h3 className="font-semibold text-white text-lg mb-2">
                      {selectedRoutine.title}
                    </h3>
                    {selectedRoutine.description && (
                      <p className="text-sm text-slate-300">
                        {selectedRoutine.description}
                      </p>
                    )}
                  </div>

                  <div className="p-3 bg-slate-700/30 rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <Dumbbell className="h-4 w-4 text-green-400" />
                      <span className="text-xs text-slate-400">
                        Total de Ejercicios
                      </span>
                    </div>
                    <p className="text-lg font-semibold text-white">
                      {selectedRoutine.exercises?.length ?? 0}
                    </p>
                  </div>

                  {selectedRoutine.durationWeeks && (
                    <div className="p-3 bg-slate-700/30 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <Calendar className="h-4 w-4 text-blue-400" />
                        <span className="text-xs text-slate-400">Duración</span>
                      </div>
                      <p className="text-lg font-semibold text-white">
                        {selectedRoutine.durationWeeks} semanas
                      </p>
                    </div>
                  )}

                  <div className="pt-3 relative">
                    <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
                    <Badge className="bg-green-500/20 text-green-300 border border-green-500/30">
                      {selectedRoutine.exercises?.length ?? 0} ejercicios
                    </Badge>
                  </div>
                </>
              ) : (
                <div className="text-center py-8">
                  <p className="text-sm text-slate-400">
                    {clientIdFromQuery
                      ? "Información del cliente"
                      : "Selecciona una rutina"}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assignment Form */}
          <Card className="lg:col-span-2 bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl">
            <CardHeader>
              <CardTitle className="text-white text-xl">
                Información de Asignación
              </CardTitle>
              <CardDescription className="text-slate-300">
                {clientIdFromQuery
                  ? "Selecciona la rutina y configura las fechas"
                  : "Selecciona el cliente y configura las fechas"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Routine Selection (when coming from client) */}
                {clientIdFromQuery && (
                  <div className="space-y-4">
                    <Label className="text-lg text-white">
                      Seleccionar Rutina
                    </Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <Input
                        placeholder="Buscar rutinas activas..."
                        className="pl-10 bg-slate-700/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-green-500/50"
                        value={routineSearchTerm}
                        onChange={(e) => setRoutineSearchTerm(e.target.value)}
                      />
                    </div>

                    {loadingRoutines && (
                      <p className="text-sm text-slate-400">
                        Cargando rutinas...
                      </p>
                    )}

                    {!loadingRoutines &&
                      filteredRoutines &&
                      filteredRoutines.length > 0 && (
                        <div className="grid gap-2 max-h-64 overflow-y-auto">
                          {filteredRoutines.map((r) => (
                            <button
                              key={r.id}
                              type="button"
                              onClick={() => handleRoutineSelect(r.id)}
                              className={`p-3 rounded-lg cursor-pointer transition-all text-left ${
                                selectedRoutineId === r.id
                                  ? "bg-green-500/20 border-2 border-green-500"
                                  : "bg-slate-700/30 hover:bg-slate-700/50 border-2 border-transparent"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex-1">
                                  <p className="font-semibold text-white">
                                    {r.title}
                                  </p>
                                  {r.description && (
                                    <p className="text-xs text-slate-400 mt-1">
                                      {r.description}
                                    </p>
                                  )}
                                  <div className="flex items-center gap-2 mt-1">
                                    <Dumbbell className="h-3 w-3 text-slate-400" />
                                    <p className="text-xs text-slate-400">
                                      {r.exercises?.length ?? 0} ejercicios
                                    </p>
                                  </div>
                                </div>
                                {selectedRoutineId === r.id && (
                                  <Badge className="bg-green-500 text-white">
                                    Seleccionada
                                  </Badge>
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      )}

                    {!loadingRoutines &&
                      (!filteredRoutines || filteredRoutines.length === 0) && (
                        <p className="text-sm text-slate-400 text-center py-8">
                          No se encontraron rutinas activas
                        </p>
                      )}

                    {errors.routineId && (
                      <p className="text-sm text-red-400">
                        {errors.routineId.message}
                      </p>
                    )}
                  </div>
                )}

                {/* Client Selection (when coming from routine) */}
                {!clientIdFromQuery && (
                  <div className="space-y-4">
                    <Label className="text-lg text-white">
                      Seleccionar Cliente
                    </Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <Input
                        placeholder="Buscar clientes activos..."
                        className="pl-10 bg-slate-700/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-green-500/50"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>

                    {loadingClients && (
                      <p className="text-sm text-slate-400">
                        Cargando clientes...
                      </p>
                    )}

                    {!loadingClients &&
                      filteredClients &&
                      filteredClients.length > 0 && (
                        <div className="grid gap-2 max-h-64 overflow-y-auto">
                          {filteredClients.map((c) => (
                            <button
                              key={c.id}
                              type="button"
                              onClick={() => handleClientSelect(c.id)}
                              className={`p-3 rounded-lg cursor-pointer transition-all text-left ${
                                selectedClientId === c.id
                                  ? "bg-green-500/20 border-2 border-green-500"
                                  : "bg-slate-700/30 hover:bg-slate-700/50 border-2 border-transparent"
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className="font-semibold text-white">
                                    {c.firstName} {c.lastName}
                                  </p>
                                  <div className="flex items-center gap-2 mt-1">
                                    <Mail className="h-3 w-3 text-slate-400" />
                                    <p className="text-xs text-slate-400">
                                      {c.email}
                                    </p>
                                  </div>
                                </div>
                                {selectedClientId === c.id && (
                                  <Badge className="bg-green-500 text-white">
                                    Seleccionado
                                  </Badge>
                                )}
                              </div>
                            </button>
                          ))}
                        </div>
                      )}

                    {!loadingClients &&
                      (!filteredClients || filteredClients.length === 0) && (
                        <p className="text-sm text-slate-400 text-center py-8">
                          No se encontraron clientes activos
                        </p>
                      )}

                    {errors.clientId && (
                      <p className="text-sm text-red-400">
                        {errors.clientId.message}
                      </p>
                    )}
                  </div>
                )}

                {/* Dates */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startDate" className="text-slate-300">
                      Fecha de Inicio <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="startDate"
                      type="date"
                      required
                      className={`bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-green-500/50 ${
                        errors.startDate ? "ring-2 ring-red-500" : ""
                      }`}
                      {...register("startDate")}
                    />
                    {errors.startDate && (
                      <p className="text-sm text-red-400">
                        {errors.startDate.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="endDate" className="text-slate-300">
                      Fecha de Fin (Opcional)
                    </Label>
                    <Input
                      id="endDate"
                      type="date"
                      className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-green-500/50"
                      {...register("endDate")}
                    />
                  </div>
                </div>

                {/* Weekly Frequency */}
                <div className="space-y-2">
                  <Label htmlFor="weeklyFrequency" className="text-slate-300">
                    Frecuencia Semanal (veces por semana)
                  </Label>
                  <Input
                    id="weeklyFrequency"
                    type="number"
                    min="1"
                    max="7"
                    defaultValue="3"
                    placeholder="Ej: 3"
                    className="bg-slate-700/50 border-0 text-white focus:ring-2 focus:ring-green-500/50"
                    {...register("weeklyFrequency", { valueAsNumber: true })}
                  />
                  <p className="text-xs text-slate-400">
                    Cuántas veces por semana el cliente debe completar esta
                    rutina
                  </p>
                </div>

                {/* Recommended Days */}
                <div className="space-y-2">
                  <Label className="text-slate-300">
                    Días Recomendados (opcional)
                  </Label>
                  <div className="flex gap-2 flex-wrap">
                    {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map(
                      (day, index) => {
                        const dayIndex = index === 6 ? 0 : index + 1; // Ajustar: Dom=0, Lun=1, etc.
                        return (
                          <label
                            key={dayIndex}
                            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-700/50 hover:bg-slate-700 cursor-pointer transition-colors"
                          >
                            <input
                              type="checkbox"
                              value={dayIndex}
                              className="text-green-500 focus:ring-green-500 rounded"
                              {...register("recommendedDays")}
                            />
                            <span className="text-sm text-slate-300">
                              {day}
                            </span>
                          </label>
                        );
                      },
                    )}
                  </div>
                  <p className="text-xs text-slate-400">
                    Sugerencia de días para entrenar (el cliente puede elegir
                    otros)
                  </p>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes" className="text-slate-300">
                    Notas (Opcional)
                  </Label>
                  <Textarea
                    id="notes"
                    placeholder="Añade notas sobre esta asignación..."
                    className="bg-slate-700/50 border-0 text-white placeholder:text-slate-400 focus:ring-2 focus:ring-green-500/50"
                    {...register("notes")}
                  />
                </div>

                <div className="flex gap-3 justify-end">
                  <Link
                    to={
                      clientIdFromQuery
                        ? `/app/clients/${clientIdFromQuery}`
                        : "/app/routines"
                    }
                  >
                    <Button
                      type="button"
                      variant="outline"
                      className="border-0 text-slate-300 hover:bg-slate-700 hover:text-white"
                    >
                      Cancelar
                    </Button>
                  </Link>
                  <Button
                    type="submit"
                    disabled={
                      assignMutation.isPending ||
                      !selectedClientId ||
                      !selectedRoutineId
                    }
                    className="bg-linear-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-lg shadow-green-500/40"
                    onClick={() => {}}
                  >
                    <UserPlus className="h-4 w-4 mr-2" />
                    {assignMutation.isPending
                      ? "Asignando..."
                      : "Asignar Rutina"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

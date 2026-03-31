import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { ProgressRecord } from '@/types/models.types';
import { useMemo } from 'react';

interface ProgressChartCardProps {
  progressData: ProgressRecord[];
  isLoading: boolean;
}

export function ProgressChartCard({ progressData, isLoading }: Readonly<ProgressChartCardProps>) {
  const chartData = useMemo(() => {
    if (!progressData || progressData.length === 0) return null;

    // Ordenar por fecha
    const sorted = [...progressData].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    // Calcular tendencias
    const firstRecord = sorted[0];
    const lastRecord = sorted[sorted.length - 1];

    // Parse to numbers in case they come as strings from DB
    const firstWeight = firstRecord.weight ? parseFloat(String(firstRecord.weight)) : null;
    const lastWeight = lastRecord.weight ? parseFloat(String(lastRecord.weight)) : null;
    const firstBodyFat = firstRecord.bodyFat ? parseFloat(String(firstRecord.bodyFat)) : null;
    const lastBodyFat = lastRecord.bodyFat ? parseFloat(String(lastRecord.bodyFat)) : null;
    const firstMuscleMass = firstRecord.muscleMass ? parseFloat(String(firstRecord.muscleMass)) : null;
    const lastMuscleMass = lastRecord.muscleMass ? parseFloat(String(lastRecord.muscleMass)) : null;

    const weightChange = lastWeight && firstWeight
      ? lastWeight - firstWeight
      : null;

    const bodyFatChange = lastBodyFat && firstBodyFat
      ? lastBodyFat - firstBodyFat
      : null;

    const muscleMassChange = lastMuscleMass && firstMuscleMass
      ? lastMuscleMass - firstMuscleMass
      : null;

    return {
      records: sorted,
      trends: {
        weight: weightChange,
        bodyFat: bodyFatChange,
        muscleMass: muscleMassChange,
      },
      first: {
        ...firstRecord,
        weight: firstWeight,
        bodyFat: firstBodyFat,
        muscleMass: firstMuscleMass,
      },
      last: {
        ...lastRecord,
        weight: lastWeight,
        bodyFat: lastBodyFat,
        muscleMass: lastMuscleMass,
      },
    };
  }, [progressData]);

  if (isLoading) {
    return (
      <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl border-0">
        <CardHeader>
          <CardTitle className="text-white">Evolución de Progreso</CardTitle>
          <CardDescription className="text-slate-300">
            Cargando datos de progreso...
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (!chartData || chartData.records.length === 0) {
    return (
      <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl border-0">
        <CardHeader>
          <CardTitle className="text-white">Evolución de Progreso</CardTitle>
          <CardDescription className="text-slate-300">
            No hay datos de progreso registrados
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-slate-400 text-sm text-center py-8">
            Agrega mediciones de progreso para ver gráficas de evolución
          </p>
        </CardContent>
      </Card>
    );
  }

  const getTrendIcon = (value: number | null) => {
    if (value === null) return null;
    if (value > 0.5) return <TrendingUp className="h-4 w-4 text-green-400" />;
    if (value < -0.5) return <TrendingDown className="h-4 w-4 text-red-400" />;
    return <Minus className="h-4 w-4 text-slate-400" />;
  };

  const getTrendColor = (value: number | null) => {
    if (value === null) return 'text-slate-400';
    if (value > 0.5) return 'text-green-400';
    if (value < -0.5) return 'text-red-400';
    return 'text-slate-400';
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const getMaxValue = (key: keyof ProgressRecord) => {
    return Math.max(...chartData.records.map((r) => r[key] as number || 0));
  };

  const getMinValue = (key: keyof ProgressRecord) => {
    const values = chartData.records.map((r) => r[key] as number || 0).filter((v) => v > 0);
    return values.length > 0 ? Math.min(...values) : 0;
  };

  const renderMiniChart = (key: keyof ProgressRecord, label: string, unit: string) => {
    const hasData = chartData.records.some((r) => r[key]);
    if (!hasData) return null;

    const maxVal = getMaxValue(key);
    const minVal = getMinValue(key);
    const range = maxVal - minVal;

    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-slate-300">{label}</span>
          <span className="text-xs text-slate-400">{chartData.records.length} mediciones</span>
        </div>

        {/* Mini chart bars */}
        <div className="flex items-end gap-1 h-16 bg-slate-900/50 rounded-lg p-2">
          {chartData.records.map((record, index) => {
            const value = record[key] as number;
            if (!value) return <div key={index} className="flex-1 bg-slate-700/30 rounded-t" />;

            const heightPercent = range > 0 ? ((value - minVal) / range) * 100 : 50;

            return (
              <div
                key={index}
                className="flex-1 bg-gradient-to-t from-orange-500 to-orange-400 rounded-t transition-all hover:opacity-80 relative group"
                style={{ height: `${Math.max(heightPercent, 5)}%` }}
                title={`${formatDate(record.date)}: ${value}${unit}`}
              >
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
                  {value}{unit}
                  <div className="text-slate-400 text-[10px]">{formatDate(record.date)}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Min/Max labels */}
        <div className="flex justify-between text-xs text-slate-500">
          <span>{minVal.toFixed(1)}{unit}</span>
          <span>{maxVal.toFixed(1)}{unit}</span>
        </div>
      </div>
    );
  };

  return (
    <Card className="bg-slate-800/70 backdrop-blur rounded-2xl shadow-2xl border-0">
      <CardHeader>
        <CardTitle className="text-white">Evolución de Progreso</CardTitle>
        <CardDescription className="text-slate-300">
          Período: {formatDate(chartData.first.date)} - {formatDate(chartData.last.date)}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Resumen de tendencias */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {chartData.trends.weight !== null && (
            <div className="bg-slate-900/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-400">Peso</span>
                {getTrendIcon(chartData.trends.weight)}
              </div>
              <div className={`text-2xl font-bold ${getTrendColor(chartData.trends.weight)}`}>
                {chartData.trends.weight > 0 ? '+' : ''}
                {chartData.trends.weight.toFixed(1)} kg
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {chartData.first.weight?.toFixed(1)} → {chartData.last.weight?.toFixed(1)} kg
              </div>
            </div>
          )}

          {chartData.trends.bodyFat !== null && (
            <div className="bg-slate-900/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-400">Grasa Corporal</span>
                {getTrendIcon(chartData.trends.bodyFat)}
              </div>
              <div className={`text-2xl font-bold ${getTrendColor(chartData.trends.bodyFat)}`}>
                {chartData.trends.bodyFat > 0 ? '+' : ''}
                {chartData.trends.bodyFat.toFixed(1)}%
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {chartData.first.bodyFat?.toFixed(1)} → {chartData.last.bodyFat?.toFixed(1)}%
              </div>
            </div>
          )}

          {chartData.trends.muscleMass !== null && (
            <div className="bg-slate-900/50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-400">Masa Muscular</span>
                {getTrendIcon(chartData.trends.muscleMass)}
              </div>
              <div className={`text-2xl font-bold ${getTrendColor(chartData.trends.muscleMass)}`}>
                {chartData.trends.muscleMass > 0 ? '+' : ''}
                {chartData.trends.muscleMass.toFixed(1)} kg
              </div>
              <div className="text-xs text-slate-500 mt-1">
                {chartData.first.muscleMass?.toFixed(1)} → {chartData.last.muscleMass?.toFixed(1)} kg
              </div>
            </div>
          )}
        </div>

        {/* Mini charts */}
        <div className="space-y-6">
          {renderMiniChart('weight', 'Evolución del Peso', 'kg')}
          {renderMiniChart('bodyFat', 'Evolución de Grasa Corporal', '%')}
          {renderMiniChart('muscleMass', 'Evolución de Masa Muscular', 'kg')}
        </div>

        {/* Medidas corporales */}
        {chartData.records.some((r) => r.chest || r.waist || r.hips || r.arms || r.legs) && (
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-300 border-t border-slate-700 pt-4">
              Medidas Corporales
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {renderMiniChart('chest', 'Pecho', 'cm')}
              {renderMiniChart('waist', 'Cintura', 'cm')}
              {renderMiniChart('hips', 'Cadera', 'cm')}
              {renderMiniChart('arms', 'Brazos', 'cm')}
              {renderMiniChart('legs', 'Piernas', 'cm')}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

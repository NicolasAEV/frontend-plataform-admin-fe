import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import type { MacroChartDataItem } from '../hooks/useNutritionDetailPage';

// Custom Tooltip Component for the Pie Chart
interface MacroTooltipPayload {
  name: string;
  grams: number;
  value: number;
  color: string;
}

interface MacroTooltipProps {
  readonly active?: boolean;
  readonly payload?: ReadonlyArray<{ payload: MacroTooltipPayload }>;
}

function MacroTooltip({ active, payload }: MacroTooltipProps) {
  if (active && payload?.length) {
    const data = payload[0].payload;
    return (
      <div className="bg-slate-800 border border-slate-600 rounded-lg p-3 shadow-xl">
        <p className="text-white font-semibold">{data.name}</p>
        <p className="text-slate-300 text-sm">{data.grams}g</p>
        <p className="text-slate-400 text-xs">{data.value} calorías</p>
      </div>
    );
  }
  return null;
}

// Custom Legend Formatter
function legendFormatter(value: string) {
  return <span className="text-slate-300 text-sm">{value}</span>;
}

interface MacroRowProps {
  readonly color: 'red' | 'blue' | 'yellow';
  readonly label: string;
  readonly grams: number;
  readonly percentage: number;
  readonly calories: number;
}

function MacroRow({ color, label, grams, percentage, calories }: MacroRowProps) {
  const colorStyles = {
    red: {
      bg: 'bg-linear-to-br from-red-500/10 to-red-600/10',
      border: 'border-red-500/20',
      dot: 'bg-red-500',
    },
    blue: {
      bg: 'bg-linear-to-br from-blue-500/10 to-blue-600/10',
      border: 'border-blue-500/20',
      dot: 'bg-blue-500',
    },
    yellow: {
      bg: 'bg-linear-to-br from-yellow-500/10 to-yellow-600/10',
      border: 'border-yellow-500/20',
      dot: 'bg-yellow-500',
    },
  };

  const styles = colorStyles[color];

  return (
    <div className={`p-4 ${styles.bg} rounded-xl border ${styles.border}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${styles.dot}`}></div>
          <span className="text-sm font-semibold text-slate-300">{label}</span>
        </div>
        <div className="text-right">
          <p className="text-xl font-bold text-white">{grams}g</p>
          <p className="text-xs text-slate-400">
            {percentage}% • {calories} cal
          </p>
        </div>
      </div>
    </div>
  );
}

interface MacrosCardProps {
  readonly chartData: MacroChartDataItem[];
  readonly protein: number;
  readonly carbs: number;
  readonly fats: number;
  readonly targetCalories: number;
}

export function MacrosCard({ chartData, protein, carbs, fats, targetCalories }: MacrosCardProps) {
  return (
    <Card className="hover:shadow-orange-500/20 transition-all duration-300">
      <CardHeader className="relative pb-6">
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-slate-600/30 to-transparent"></div>
        <CardTitle>Macronutrientes</CardTitle>
        <CardDescription>Distribución diaria de macros</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Pie Chart */}
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={MacroTooltip} />
              <Legend verticalAlign="bottom" height={36} formatter={legendFormatter} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Macro Cards */}
        <div className="space-y-3">
          <MacroRow
            color="red"
            label="Proteína"
            grams={protein}
            percentage={Math.round(((protein * 4) / targetCalories) * 100)}
            calories={protein * 4}
          />
          <MacroRow
            color="blue"
            label="Carbohidratos"
            grams={carbs}
            percentage={Math.round(((carbs * 4) / targetCalories) * 100)}
            calories={carbs * 4}
          />
          <MacroRow
            color="yellow"
            label="Grasas"
            grams={fats}
            percentage={Math.round(((fats * 9) / targetCalories) * 100)}
            calories={fats * 9}
          />
        </div>
      </CardContent>
    </Card>
  );
}

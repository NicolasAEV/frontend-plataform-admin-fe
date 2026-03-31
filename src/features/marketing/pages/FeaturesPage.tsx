import { Link } from 'react-router-dom';
import { MarketingButton } from '@/components/marketing/MarketingButton';
import { MarketingCard, MarketingCardDescription, MarketingCardHeader, MarketingCardTitle } from '@/components/marketing/MarketingCard';
import { 
  Dumbbell, 
  Apple, 
  Users, 
  TrendingUp, 
  Calendar, 
  FileText, 
  Image, 
  BarChart3,
  Clock,
  Smartphone,
  Shield,
  Zap,
  ArrowRight
} from 'lucide-react';

export function FeaturesPage() {
  const features = [
    {
      icon: Dumbbell,
      title: 'Rutinas de Ejercicio Personalizadas',
      description: 'Crea rutinas completas con ejercicios detallados, series, repeticiones, peso, descanso y notas específicas',
      benefits: [
        'Biblioteca de ejercicios predefinidos',
        'Plantillas reutilizables',
        'Asignación automática a clientes',
        'Historial de rutinas anteriores'
      ],
      color: 'blue'
    },
    {
      icon: Apple,
      title: 'Planes Nutricionales Completos',
      description: 'Diseña planes de alimentación personalizados con cálculo automático de calorías y distribución de macronutrientes',
      benefits: [
        'Base de datos de alimentos',
        'Cálculo automático de macronutrientes y porcentajes',
        'Distribución por comidas',
        'Opciones de sustitución de alimentos'
      ],
      color: 'green'
    },
    {
      icon: Users,
      title: 'Gestión Integral de Clientes',
      description: 'Administra la ficha de tus clientes con historial, notas, asignaciones y seguimiento',
      benefits: [
        'Datos personales y objetivos',
        'Historial médico y lesiones',
        'Notas y observaciones',
        'Estado de membresía'
      ],
      color: 'purple'
    },
    {
      icon: TrendingUp,
      title: 'Seguimiento de Progreso',
      description: 'Monitorea la evolución de tus clientes con métricas, fotos y reportes exportables',
      benefits: [
        'Registro de peso y medidas',
        'Fotos de progreso comparativas',
        'Gráficos de evolución',
        'Análisis de composición corporal'
      ],
      color: 'orange'
    },
    {
      icon: Calendar,
      title: 'Planificación y Calendario',
      description: 'Organiza sesiones, citas y seguimientos en un calendario integrado',
      benefits: [
        'Vista diaria, semanal y mensual',
        'Recordatorios automáticos',
        'Sincronización con clientes',
        'Gestión de disponibilidad'
      ],
      color: 'pink'
    },
    {
      icon: BarChart3,
      title: 'Reportes y Análisis',
      description: 'Genera reportes automáticos del progreso y exporta en PDF plantillas con datos del cliente',
      benefits: [
        'Informes personalizables',
        'Exportación a PDF',
        'Estadísticas de adherencia',
        'Métricas de resultados'
      ],
      color: 'indigo'
    },
    {
      icon: FileText,
      title: 'Documentación Completa',
      description: 'Mantén la documentación, consentimientos e informes organizados y accesibles',
      benefits: [
        'Contratos y acuerdos',
        'Consentimientos informados',
        'Historial de comunicaciones',
        'Notas de sesiones'
      ],
      color: 'yellow'
    },
    {
      icon: Image,
      title: 'Galería de Fotos',
      description: 'Almacena y compara fotos de progreso de manera organizada',
      benefits: [
        'Almacenamiento ilimitado',
        'Comparación lado a lado',
        'Organización por fecha',
        'Privacidad garantizada'
      ],
      color: 'cyan'
    }
  ];

  const additionalFeatures = [
    {
      icon: Clock,
      title: 'Acceso 24/7',
      description: 'Trabaja cuando quieras, desde donde quieras'
    },
    {
      icon: Smartphone,
      title: 'Multi-dispositivo',
      description: 'Desktop, tablet y móvil sincronizados'
    },
    {
      icon: Shield,
      title: 'Datos Seguros',
      description: 'Encriptación y backups automáticos'
    },
    {
      icon: FileText,
      title: 'Generación de PDFs',
      description: 'Exporta reportes y rutinas en PDF con sección de coach y plantillas personalizables'
    },
    {
      icon: Zap,
      title: 'Chat IA',
      description: 'Asistente IA para generar planes y prompts mejorados (nutrición y entrenamiento)'
    },
    {
      icon: Zap,
      title: 'Actualizaciones',
      description: 'Nuevas funciones cada mes'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      blue: { bg: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-200' },
      green: { bg: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-200' },
      purple: { bg: 'bg-slate-800', text: 'text-white', border: 'border-slate-700' },
      orange: { bg: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-200' },
      pink: { bg: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-200' },
      indigo: { bg: 'bg-slate-800', text: 'text-white', border: 'border-slate-700' },
      yellow: { bg: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-200' },
      cyan: { bg: 'bg-orange-100', text: 'text-orange-600', border: 'border-orange-200' },
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Todas las herramientas que necesitas
          </h1>
          <p className="text-xl text-slate-200 max-w-3xl mx-auto">
            Funcionalidades profesionales diseñadas para hacer crecer tu negocio de coaching
          </p>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon;
              const colors = getColorClasses(feature.color);
              
              return (
                <MarketingCard key={feature.title} className={`border-2 ${colors.border} hover:shadow-lg transition-shadow`}>
                  <MarketingCardHeader>
                    <div className={`w-14 h-14 ${colors.bg} rounded-xl flex items-center justify-center mb-4`}>
                      <Icon className={`h-7 w-7 ${colors.text}`} />
                    </div>
                    <MarketingCardTitle className="text-2xl mb-3">{feature.title}</MarketingCardTitle>
                    <MarketingCardDescription className="text-base mb-4">
                      {feature.description}
                    </MarketingCardDescription>
                    <ul className="space-y-2">
                      {feature.benefits.map((benefit) => (
                        <li key={benefit} className="flex items-start gap-2 text-sm text-slate-600">
                          <div className={`w-1.5 h-1.5 ${colors.bg} rounded-full mt-2 shrink-0`}></div>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </MarketingCardHeader>
                </MarketingCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Y mucho más...</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-orange-600" />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-slate-600 text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            ¿Listo para empezar?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Descubre todas estas funcionalidades y potencia tu negocio
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <MarketingButton size="lg" className="bg-white text-white hover:bg-slate-100 text-lg px-8 py-6">
                Comenzar Ahora
                <ArrowRight className="ml-2 h-5 w-5" />
              </MarketingButton>
            </Link>
            <Link to="/pricing">
              <MarketingButton size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8 py-6">
                Ver Precios
              </MarketingButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

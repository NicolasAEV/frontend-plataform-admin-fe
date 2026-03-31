import { Link } from "react-router-dom";
import { MarketingButton } from "@/components/marketing/MarketingButton";
import {
  MarketingCard,
  MarketingCardDescription,
  MarketingCardHeader,
  MarketingCardTitle,
} from "@/components/marketing/MarketingCard";
import {
  Dumbbell,
  Users,
  Apple,
  TrendingUp,
  CheckCircle,
  ArrowRight,
  Info,
} from "lucide-react";

export function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-10 md:py-28 lg:py-36 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-16 items-center">
            <div className="text-center lg:text-left space-y-8 md:space-y-10 animate-fade-in">
              <div className="inline-block">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500/20 to-orange-600/20 rounded-full text-orange-300 text-sm font-semibold backdrop-blur-sm shadow-lg">
                  <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse shadow-lg shadow-orange-400/50"></span>
                  <span>Plataforma #1 para Coaches</span>
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-tight leading-[1.1]">
                Transforma tu{" "}
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-500 to-orange-600 mt-2 md:mt-3 animate-gradient">
                  Coaching Fitness
                </span>
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                La plataforma integral que necesitas para gestionar rutinas,
                nutrición y clientes. Todo en un solo lugar, optimizado para tu
                éxito.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <Link to="/register" className="group">
                  <MarketingButton
                    size="lg"
                    className="w-full sm:w-auto text-lg px-10 py-8 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-2xl shadow-orange-500/50 hover:shadow-orange-500/70 transition-all duration-300 font-bold transform hover:scale-105"
                  >
                    Comenzar Ahora
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </MarketingButton>
                </Link>
                <Link to="/contact" className="group">
                  <MarketingButton
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto text-lg px-10 py-8 border-2 border-slate-600 text-white hover:bg-white/10 hover:border-orange-400 transition-all duration-300 font-semibold backdrop-blur-sm"
                  >
                    Solicitar Demo
                  </MarketingButton>
                </Link>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative lg:pl-8">
              <div className="relative aspect-square max-w-lg mx-auto">
                {/* Main Card */}
                <div className="absolute inset-0 bg-slate-800/60 backdrop-blur-2xl rounded-3xl shadow-2xl p-6 sm:p-8 lg:p-10 transform hover:scale-[1.02] transition-all duration-500">
                  <div className="space-y-5 sm:space-y-7">
                    {/* Stats Cards */}
                    <div className="bg-slate-900 backdrop-blur-sm rounded-2xl p-5 sm:p-7 hover:bg-slate-700/40 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/20 group cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 bg-linear-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-xl shadow-orange-500/40 shrink-0 group-hover:scale-110 transition-transform duration-300">
                          <Dumbbell className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
                        </div>
                        <div>
                          <div className="text-slate-400 text-sm sm:text-base font-medium mb-1">
                            Rutinas Activas
                          </div>
                          <div className="text-white text-2xl sm:text-3xl font-bold">
                            42
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-900 backdrop-blur-sm rounded-2xl p-5 sm:p-7 hover:bg-slate-800 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/20 group cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 bg-linear-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center shadow-xl shadow-green-500/40 shrink-0 group-hover:scale-110 transition-transform duration-300">
                          <Users className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
                        </div>
                        <div>
                          <div className="text-slate-400 text-sm sm:text-base font-medium mb-1">
                            Clientes Activos
                          </div>
                          <div className="text-white text-2xl sm:text-3xl font-bold">
                            28
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-900 backdrop-blur-sm rounded-2xl p-5 sm:p-7 hover:bg-slate-800 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 group cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 bg-linear-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/40 shrink-0 group-hover:scale-110 transition-transform duration-300">
                          <TrendingUp className="h-7 w-7 sm:h-8 sm:w-8 text-white" />
                        </div>
                        <div>
                          <div className="text-slate-400 text-sm sm:text-base font-medium mb-1">
                            Progreso Mensual
                          </div>
                          <div className="text-white text-2xl sm:text-3xl font-bold">
                            +24%
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Elements - Enhanced */}
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl rotate-12 opacity-20 blur-2xl animate-pulse"></div>
                <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-gradient-to-br from-slate-700 to-slate-800 rounded-full opacity-30 blur-3xl"></div>
                <div className="absolute top-1/2 right-0 w-24 h-24 bg-blue-500 rounded-full opacity-10 blur-2xl"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-br from-slate-700 to-slate-800 rounded-full mix-blend-lighten filter blur-3xl opacity-10 animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-orange-500 to-orange-600 rounded-full mix-blend-lighten filter blur-3xl opacity-10"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(251,146,60,0.1),transparent_50%)]"></div>
        </div>
      </section>

      {/* Features Preview Section */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="inline-block px-5 py-2.5 bg-gradient-to-r from-orange-100 to-orange-50 text-orange-600 rounded-full text-sm font-bold mb-6 shadow-sm border border-orange-200">
              Funcionalidades
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
              Todo lo que necesitas para crecer
            </h2>
            <p className="text-xl sm:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Herramientas profesionales diseñadas para optimizar tu tiempo y
              resultados
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <MarketingCard className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden border border-slate-100">
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-orange-500 to-orange-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              <MarketingCardHeader className="space-y-5 relative z-10">
                <div className="w-14 h-14 bg-linear-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                  <Dumbbell className="h-7 w-7 text-white" />
                </div>
                <MarketingCardTitle className="text-xl font-bold text-slate-900">
                  Rutinas de Ejercicio
                </MarketingCardTitle>
                <MarketingCardDescription className="text-base leading-relaxed text-slate-600">
                  Crea y personaliza rutinas completas con ejercicios, series,
                  repeticiones y notas
                </MarketingCardDescription>
              </MarketingCardHeader>
            </MarketingCard>

            <MarketingCard className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden border border-slate-100">
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-green-500 to-green-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              <MarketingCardHeader className="space-y-5 relative z-10">
                <div className="w-14 h-14 bg-linear-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                  <Apple className="h-7 w-7 text-white" />
                </div>
                <MarketingCardTitle className="text-xl font-bold text-slate-900">
                  Planes Nutricionales
                </MarketingCardTitle>
                <MarketingCardDescription className="text-base leading-relaxed text-slate-600">
                  Diseña planes de alimentación personalizados con cálculo
                  automático de macros
                </MarketingCardDescription>
              </MarketingCardHeader>
            </MarketingCard>

            <MarketingCard className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden border border-slate-100">
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-blue-500 to-blue-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              <MarketingCardHeader className="space-y-5 relative z-10">
                <div className="w-14 h-14 bg-linear-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                  <Users className="h-7 w-7 text-white" />
                </div>
                <MarketingCardTitle className="text-xl font-bold text-slate-900">
                  Gestión de Clientes
                </MarketingCardTitle>
                <MarketingCardDescription className="text-base leading-relaxed text-slate-600">
                  Administra todos tus clientes con fichas completas y
                  seguimiento detallado
                </MarketingCardDescription>
              </MarketingCardHeader>
            </MarketingCard>

            <MarketingCard className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden border border-slate-100">
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-purple-500 to-purple-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              <MarketingCardHeader className="space-y-5 relative z-10">
                <div className="w-14 h-14 bg-linear-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                  <TrendingUp className="h-7 w-7 text-white" />
                </div>
                <MarketingCardTitle className="text-xl font-bold text-slate-900">
                  Seguimiento de Progreso
                </MarketingCardTitle>
                <MarketingCardDescription className="text-base leading-relaxed text-slate-600">
                  Monitorea el progreso de tus clientes con métricas, fotos y
                  análisis
                </MarketingCardDescription>
              </MarketingCardHeader>
            </MarketingCard>
          </div>

          <div className="text-center mt-16">
            <Link to="/features" className="group">
              <MarketingButton
                size="lg"
                variant="outline"
                className="border-2 border-orange-400 text-orange-600 hover:bg-gradient-to-r hover:from-orange-50 hover:to-orange-100 hover:border-orange-500 px-10 py-7 bg-transparent font-semibold text-lg shadow-md hover:shadow-xl transition-all duration-300"
              >
                Ver todas las funcionalidades
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </MarketingButton>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <span className="inline-block px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-6">
                Beneficios
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight">
                Dedica más tiempo a entrenar, menos a administrar
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Nuestra plataforma automatiza las tareas repetitivas para que te
                enfoques en lo que realmente importa: transformar la vida de tus
                clientes.
              </p>
              <div className="space-y-4">
                {[
                  {
                    text: "Ahorra hasta 10 horas semanales en gestión",
                    icon: "⏱️",
                  },
                  { text: "Acceso desde cualquier dispositivo", icon: "📱" },
                  {
                    text: "Plantillas reutilizables de rutinas y planes",
                    icon: "📋",
                  },
                  { text: "Sincronización en tiempo real", icon: "🔄" },
                  { text: "Reportes de progreso automatizados", icon: "📊" },
                  { text: "Soporte técnico especializado", icon: "💬" },
                ].map((benefit) => (
                  <div
                    key={benefit.text}
                    className="flex items-start gap-4 p-4 bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 group"
                  >
                    <div className="text-2xl shrink-0 group-hover:scale-110 transition-transform duration-300">
                      {benefit.icon}
                    </div>
                    <div className="flex items-center gap-3 flex-1">
                      <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                      <span className="text-slate-700 font-medium">
                        {benefit.text}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <div className="relative aspect-square max-w-lg mx-auto">
                {/* Main Visual Container */}
                <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl p-6 sm:p-8 overflow-hidden border border-slate-100">
                  <div className="h-full flex flex-col justify-between relative z-10">
                    {/* Top Section - Progress Ring */}
                    <div className="flex justify-center mb-4 sm:mb-6">
                      <div className="relative w-32 h-32 sm:w-40 sm:h-40">
                        <div className="absolute inset-0 rounded-full border-6 sm:border-8 border-slate-200"></div>
                        <div className="absolute inset-0 rounded-full border-6 sm:border-8 border-orange-500 border-t-transparent border-r-transparent transform rotate-45"></div>
                        <div className="absolute inset-0 flex items-center justify-center flex-col">
                          <div className="text-2xl sm:text-3xl font-bold text-slate-900">
                            85%
                          </div>
                          <div className="text-xs sm:text-sm text-slate-500">
                            Completado
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      <div className="bg-slate-50 rounded-xl p-3 sm:p-4 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 group">
                        <div className="text-lg sm:text-xl mb-1">💪</div>
                        <div className="text-lg sm:text-xl font-bold text-slate-900">
                          156
                        </div>
                        <div className="text-xs text-slate-500">Ejercicios</div>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-3 sm:p-4 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 group">
                        <div className="text-lg sm:text-xl mb-1">🎯</div>
                        <div className="text-lg sm:text-xl font-bold text-slate-900">
                          42
                        </div>
                        <div className="text-xs text-slate-500">Metas</div>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-3 sm:p-4 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 group">
                        <div className="text-lg sm:text-xl mb-1">🔥</div>
                        <div className="text-lg sm:text-xl font-bold text-slate-900">
                          2.4K
                        </div>
                        <div className="text-xs text-slate-500">Calorías</div>
                      </div>
                      <div className="bg-slate-50 rounded-xl p-3 sm:p-4 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 group">
                        <div className="text-lg sm:text-xl mb-1">⏱️</div>
                        <div className="text-lg sm:text-xl font-bold text-slate-900">
                          45m
                        </div>
                        <div className="text-xs text-slate-500">Tiempo</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-orange-500 rounded-2xl rotate-12 opacity-20 blur-xl"></div>
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-orange-400 rounded-full opacity-20 blur-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 via-white to-slate-50 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-orange-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-blue-50 text-blue-600 rounded-full text-sm font-semibold border border-blue-200/50 shadow-sm">
              <Info className="h-4 w-4" />
              Información Importante
            </span>
          </div>

          <div className="relative group">
            {/* Glow effect on hover */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 via-slate-500/10 to-orange-500/20 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 sm:p-10 lg:p-12 border border-slate-200/80 shadow-xl hover:shadow-2xl transition-all duration-500">
              {/* Top accent bar */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-600 rounded-b-full"></div>

              <div className="flex flex-col sm:flex-row items-start gap-6">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-xl shadow-blue-500/30 shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500">
                  <Info className="h-8 w-8 text-white" />
                </div>

                <div className="space-y-4 flex-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-3">
                    Aviso Importante
                    <span className="inline-block w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                  </h3>

                  <div className="h-px w-16 bg-gradient-to-r from-blue-500 to-transparent"></div>

                  <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                    <span className="font-semibold text-slate-800">
                      CoachPlatform
                    </span>{" "}
                    no reemplaza la relación profesional entre un entrenador
                    personal o un nutricionista certificado y su cliente.
                    Nuestra plataforma está diseñada como un{" "}
                    <span className="text-blue-600 font-medium">
                      complemento avanzado
                    </span>{" "}
                    y un{" "}
                    <span className="text-blue-600 font-medium">
                      asistente de gestión
                    </span>{" "}
                    para potenciar tu práctica diaria.
                  </p>

                  <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                    Úsala para optimizar la administración de clientes, generar
                    plantillas rápidamente y obtener análisis preliminares de
                    IA, permitiéndote dedicar más tiempo a la intervención, el
                    contacto personal y la toma de decisiones profesionales que
                    solo tú puedes ofrecer.
                  </p>

                  <div className="pt-4 flex items-center gap-3 text-sm text-slate-500 border-t border-slate-100">
                    <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                      <span className="text-base">👨‍⚕️</span>
                    </div>
                    <span className="italic">
                      La responsabilidad final de la planificación y el
                      seguimiento recae siempre en el entrenador o
                      nutricionista.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center space-y-8">
            <div className="inline-block">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/20 border border-orange-500/30 rounded-full text-orange-300 text-sm font-medium">
                <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse"></span>
                <span>Oferta Especial</span>
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Comienza a transformar{" "}
              <span className="block text-transparent bg-clip-text bg-linear-to-r from-orange-300 to-orange-500 mt-2">
                tu negocio hoy
              </span>
            </h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Acceso completo a todas las funcionalidades. Sin compromiso,
              cancela cuando quieras.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/register">
                <MarketingButton
                  size="lg"
                  className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white text-lg px-10 py-7 shadow-2xl shadow-orange-500/40 font-semibold"
                >
                  Crear Cuenta
                  <ArrowRight className="ml-2 h-5 w-5" />
                </MarketingButton>
              </Link>
              <Link to="/pricing">
                <MarketingButton
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-2 border-slate-600 text-white hover:bg-white/10 hover:border-orange-500 hover:text-white px-10 py-6 transition-all duration-300 bg-transparent"
                >
                  Ver Planes y Precios
                </MarketingButton>
              </Link>
            </div>

            {/* Trust Elements */}
            <div className="flex flex-wrap items-center justify-center gap-8 pt-8">
              <div className="flex items-center gap-2 text-slate-400">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>Sin tarjeta requerida</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>Cancela cuando quieras</span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <CheckCircle className="h-5 w-5 text-green-400" />
                <span>Soporte 24/7</span>
              </div>
            </div>
          </div>
        </div>

        {/* Background Effects */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-h-4xl bg-orange-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,146,60,0.1),transparent_70%)]"></div>
        </div>
      </section>
    </div>
  );
}

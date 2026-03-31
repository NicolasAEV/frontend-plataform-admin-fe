import { Link } from 'react-router-dom';
import { MarketingButton } from '@/components/marketing/MarketingButton';
import { MarketingCard, MarketingCardContent, MarketingCardDescription, MarketingCardHeader, MarketingCardTitle } from '@/components/marketing/MarketingCard';
import { Badge } from '@/components/ui/badge';
import { Check, X, ArrowRight } from 'lucide-react';

export function PricingPage() {
  const plans = [
    {
      name: 'Starter',
      price: '9.990',
      period: 'mes',
      description: 'Perfecto para entrenadores que están comenzando',
      popular: false,
      features: [
        { text: 'Hasta 10 clientes activos', included: true },
        { text: 'Rutinas ilimitadas', included: true },
        { text: 'Planes nutricionales (cálculo de macros)', included: true },
        { text: 'Exportar a PDF (plantillas básicas)', included: true },
        { text: 'Asignaciones y seguimiento', included: true },
        { text: 'Soporte por email', included: true },
        { text: 'Marca personalizada', included: false },
        { text: 'API access', included: false },
      ],
      cta: 'Comenzar Prueba',
      ctaVariant: 'outline' as const,
    },
    {
      name: 'Professional',
      price: '24.990',
      period: 'mes',
      description: 'Para entrenadores establecidos y pequeños estudios',
      popular: true,
      features: [
        { text: 'Hasta 50 clientes activos', included: true },
        { text: 'Rutinas ilimitadas', included: true },
        { text: 'Planes nutricionales avanzados (macros y %)', included: true },
        { text: 'Exportar PDFs personalizables', included: true },
        { text: 'Chat IA y prompts personalizados', included: true },
        { text: 'Soporte prioritario', included: true },
        { text: 'Reportes avanzados y analytics', included: true },
        { text: 'Marca personalizada (logo)', included: true },
        { text: 'API access', included: false },
      ],
      cta: 'Comenzar Prueba',
      ctaVariant: 'default' as const,
    },
  ];

  const faqs = [
    {
      question: '¿Puedo cambiar de plan en cualquier momento?',
      answer: 'Sí, puedes actualizar o cambiar tu plan en cualquier momento. Los cambios se aplican de inmediato.',
    },
    {
      question: '¿Qué sucede si supero el límite de clientes?',
      answer: 'Te notificaremos cuando te acerques al límite. Puedes actualizar tu plan o contactarnos para una solución personalizada.',
    },
    {
      question: '¿Ofrecen descuentos por pago anual?',
      answer: 'Sí, ofrecemos descuentos especiales al pagar anualmente. Contacta con ventas para más detalles.',
    },
    {
      question: '¿Hay algún costo de instalación o configuración?',
      answer: 'No, no hay costos ocultos. El precio que ves es el precio que pagas, sin cargos adicionales.',
    },
    {
      question: '¿Puedo cancelar en cualquier momento?',
      answer: 'Sí, puedes cancelar tu suscripción en cualquier momento sin penalizaciones.',
    },
    {
      question: '¿Los datos de mis clientes están seguros?',
      answer: 'Absolutamente. Utilizamos encriptación de nivel bancario y cumplimos con todas las regulaciones de protección de datos.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Precios simples y transparentes
          </h1>
          <p className="text-xl text-slate-200 max-w-3xl mx-auto">
            Elige el plan perfecto para tu negocio.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {plans.map((plan) => (
              <MarketingCard
                key={plan.name}
                className={`relative ${
                  plan.popular
                    ? 'border-orange-500 border-2 shadow-2xl scale-105'
                    : 'border-slate-200'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge className="bg-orange-500 text-white px-4 py-1">
                      Más Popular
                    </Badge>
                  </div>
                )}
                <MarketingCardHeader>
                  <MarketingCardTitle className="text-2xl">{plan.name}</MarketingCardTitle>
                  <MarketingCardDescription className="text-base">
                    {plan.description}
                  </MarketingCardDescription>
                  <div className="mt-6">
                    <span className="text-5xl font-bold">${plan.price} CLP</span>
                    <span className="text-slate-600">/{plan.period}</span>
                  </div>
                </MarketingCardHeader>
                <MarketingCardContent>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature) => (
                      <li
                        key={feature.text}
                        className="flex items-start gap-3"
                      >
                        {feature.included ? (
                          <Check className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                        ) : (
                          <X className="h-5 w-5 text-slate-300 shrink-0 mt-0.5" />
                        )}
                        <span
                          className={
                            feature.included
                              ? 'text-slate-700'
                              : 'text-slate-400'
                          }
                        >
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link to={plan.name === 'Business' ? '/contact' : '/register'}>
                    <MarketingButton
                      variant={plan.ctaVariant}
                      size="lg"
                      className="w-full"
                    >
                      {plan.cta}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </MarketingButton>
                  </Link>
                </MarketingCardContent>
              </MarketingCard>
            ))}
          </div>

          {/* Additional Info */}
          <div className="mt-16 text-center">
            <p className="text-slate-600 mb-4">
              Todos los planes incluyen:
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-700">
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-600" />
                Actualizaciones incluidas
              </span>
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-600" />
                Soporte técnico
              </span>
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-600" />
                Backups automáticos
              </span>
              <span className="flex items-center gap-2">
                <Check className="h-4 w-4 text-green-600" />
                Seguridad SSL
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">
            Preguntas Frecuentes
          </h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <MarketingCard key={faq.question}>
                <MarketingCardHeader>
                  <MarketingCardTitle className="text-lg">{faq.question}</MarketingCardTitle>
                  <MarketingCardDescription className="text-base">
                    {faq.answer}
                  </MarketingCardDescription>
                </MarketingCardHeader>
              </MarketingCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            ¿Aún tienes dudas?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Nuestro equipo está listo para ayudarte a elegir el mejor plan para tu negocio
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <MarketingButton size="lg" className="bg-white text-orange-600 hover:bg-slate-100 text-lg px-8 py-6">
                Hablar con Ventas
                <ArrowRight className="ml-2 h-5 w-5" />
              </MarketingButton>
            </Link>
            <Link to="/register">
              <MarketingButton size="lg" variant="outline" className="border-white text-white hover:bg-white/10 text-lg px-8 py-6">
                Comenzar Ahora
              </MarketingButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { MarketingButton } from '@/components/marketing/MarketingButton';
import {
  MarketingCard,
  MarketingCardDescription,
  MarketingCardHeader,
  MarketingCardTitle,
} from '@/components/marketing/MarketingCard';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

/**
 * Contact Info Section - Presentational Component
 *
 * Responsibilities:
 * - Render contact information cards
 * - Display email, phone, address, hours
 * - Show demo CTA
 *
 * Does NOT handle:
 * - Navigation logic (uses Link component)
 * - Business logic
 * - Data fetching
 */

export function ContactInfoSection() {
  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'hola@coachplatform.com',
      link: 'mailto:hola@coachplatform.com',
      description: 'Respuesta en menos de 24 horas',
      bgColor: 'bg-orange-100',
      iconColor: 'text-orange-600',
    },
    {
      icon: Phone,
      title: 'Teléfono',
      value: '+34 900 123 456',
      link: 'tel:+34900123456',
      description: 'Lunes a Viernes, 9:00 - 18:00',
      bgColor: 'bg-orange-100',
      iconColor: 'text-orange-600',
    },
    {
      icon: MapPin,
      title: 'Oficina',
      value: 'Calle Principal 123\n28001 Madrid, España',
      description: null,
      bgColor: 'bg-slate-800',
      iconColor: 'text-white',
    },
    {
      icon: Clock,
      title: 'Horario',
      value: 'Lunes - Viernes: 9:00 - 18:00\nSábado - Domingo: Cerrado',
      description: null,
      bgColor: 'bg-slate-800',
      iconColor: 'text-white',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold mb-4">¿Prefieres contactarnos directamente?</h2>
        <p className="text-slate-600 text-lg">
          Nuestro equipo está disponible para responder todas tus preguntas
        </p>
      </div>

      <div className="space-y-6">
        {contactInfo.map((info) => {
          const Icon = info.icon;
          return (
            <MarketingCard key={info.title} className="border-none shadow-lg">
              <MarketingCardHeader>
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 ${info.bgColor} rounded-lg flex items-center justify-center shrink-0`}
                  >
                    <Icon className={`h-6 w-6 ${info.iconColor}`} />
                  </div>
                  <div>
                    <MarketingCardTitle className="text-lg mb-1">{info.title}</MarketingCardTitle>
                    <MarketingCardDescription className="text-base">
                      {info.link ? (
                        <a href={info.link} className="text-orange-600 hover:underline">
                          {info.value}
                        </a>
                      ) : (
                        info.value.split('\n').map((line, index) => (
                          <span key={index}>
                            {line}
                            {index < info.value.split('\n').length - 1 && <br />}
                          </span>
                        ))
                      )}
                    </MarketingCardDescription>
                    {info.description && (
                      <p className="text-sm text-slate-600 mt-1">{info.description}</p>
                    )}
                  </div>
                </div>
              </MarketingCardHeader>
            </MarketingCard>
          );
        })}
      </div>

      <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
        <h3 className="font-semibold text-lg mb-2">¿Quieres ver la plataforma en acción?</h3>
        <p className="text-slate-600 mb-4">
          Programa una demo personalizada de 30 minutos con nuestro equipo
        </p>
        <Link to="/register">
          <MarketingButton
            variant="default"
            size="lg"
            className="w-full bg-orange-500 hover:bg-orange-600"
          >
            Solicitar Demo en Vivo
          </MarketingButton>
        </Link>
      </div>
    </div>
  );
}

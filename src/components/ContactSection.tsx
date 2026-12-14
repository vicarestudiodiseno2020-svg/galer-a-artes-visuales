import React, { useEffect, useState } from 'react';
import { Mail, MapPin, Clock, CheckCircle2 } from 'lucide-react';
import {
  ARTWORKS,
  Artwork,
  STUDIO_EMAIL,
  STUDIO_INSTAGRAM,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/artworks';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ContactSectionProps {
  preselectedArtwork: Artwork | null;
  preselectedFramed: boolean;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedArtwork,
  preselectedFramed,
}) => {
  const [name, setName] = useState('');
  const [selectedPiece, setSelectedPiece] = useState('Encargo personalizado');
  const [deliveryPref, setDeliveryPref] = useState('Obra con paspartú sin marco');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    if (preselectedArtwork) {
      setSelectedPiece(`Obra ${preselectedArtwork.catalogNumber} — ${preselectedArtwork.title}`);
      setDeliveryPref(
        preselectedFramed
          ? 'Con enmarcado galería'
          : 'Obra con paspartú sin marco'
      );
    }
  }, [preselectedArtwork, preselectedFramed]);

  const composedMessage = `Hola${name ? `, soy ${name}` : ''}. Me interesa consultar por: ${selectedPiece}. Formato preferido: ${deliveryPref}.${message ? ` Comentario: ${message}` : ''}`;

  return (
    <section id="contacto" className="py-20 lg:py-28 border-t border-[#E6E5E0] bg-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Direct Channels & WhatsApp */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-xs text-[#575652] tracking-wide mb-3">
                Contacto
              </p>
              <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#141413] tracking-tight">
                Hablemos directamente sobre tu obra
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#2C2C2A]">
                Respondo personalmente todas las consultas sobre obras disponibles, envíos, enmarcados y retratos a pedido.
              </p>
            </div>

            {/* Primary WhatsApp Card */}
            <div className="bg-[#F7F7F5] border border-[#E6E5E0] p-6 space-y-4">
              <div className="flex items-baseline justify-between gap-2">
                <div className="text-sm font-semibold text-[#141413]">
                  Atención inmediata por WhatsApp
                </div>
                <span className="text-xs text-[#575652] tabular-nums">{WHATSAPP_DISPLAY}</span>
              </div>
              <p className="text-sm text-[#575652] leading-relaxed">
                Envíame una foto si deseas cotizar un retrato o consúltame por cualquiera de las 12 obras de la galería.
              </p>
              <a
                href={buildWhatsAppUrl('Hola, visité la galería Artes Visuales Carol y me gustaría hacer una consulta.')}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#15613B] text-white text-sm font-medium hover:bg-[#104D2F] transition-colors whitespace-nowrap"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Abrir chat en WhatsApp</span>
              </a>
            </div>

            {/* Studio Contact Details */}
            <dl className="space-y-4 border-t border-[#E6E5E0] pt-6 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#575652] mt-0.5 shrink-0" />
                <div>
                  <dt className="text-xs text-[#575652]">Correo del taller</dt>
                  <dd className="text-[#141413] font-medium mt-0.5">
                    <a href={`mailto:${STUDIO_EMAIL}`} className="hover:underline">
                      {STUDIO_EMAIL}
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#575652] mt-0.5 shrink-0" />
                <div>
                  <dt className="text-xs text-[#575652]">Estudio y envíos</dt>
                  <dd className="text-[#141413] mt-0.5">
                    Buenos Aires · Envíos certificados nacionales e internacionales · {STUDIO_INSTAGRAM}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#575652] mt-0.5 shrink-0" />
                <div>
                  <dt className="text-xs text-[#575652]">Horario de respuesta</dt>
                  <dd className="text-[#141413] mt-0.5">Lunes a sábado · 10:00 a 19:00 hs</dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right: Structured WhatsApp Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="border border-[#E6E5E0] bg-[#FAF9F7] p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-xl font-serif font-medium text-[#141413]">
                  Preparar consulta personalizada
                </h3>
                <p className="mt-1 text-sm text-[#575652]">
                  Completa estos datos para iniciar tu conversación por WhatsApp con el detalle exacto.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#141413]">
                    Tu nombre
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Laura Gómez"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E6E5E0] text-sm text-[#141413] placeholder:text-[#8E8D88] focus:outline-none focus:border-[#141413]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-artwork" className="block text-xs font-medium text-[#141413]">
                    Obra o tipo de encargo
                  </label>
                  <select
                    id="contact-artwork"
                    value={selectedPiece}
                    onChange={(e) => setSelectedPiece(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#E6E5E0] text-sm text-[#141413] focus:outline-none focus:border-[#141413]"
                  >
                    <option value="Encargo personalizado">Encargo personalizado (retrato / mascota)</option>
                    {ARTWORKS.map((art) => (
                      <option key={art.id} value={`Obra ${art.catalogNumber} — ${art.title}`}>
                        Obra {art.catalogNumber} — {art.title} (${art.costs.originalPrice} USD)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-medium text-[#141413]">
                  Formato de entrega preferido
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {[
                    'Obra con paspartú sin marco',
                    'Con enmarcado galería',
                    'A coordinar / consulta',
                  ].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setDeliveryPref(option)}
                      className={`px-3 py-2.5 text-xs font-medium border text-left transition-colors cursor-pointer ${
                        deliveryPref === option
                          ? 'border-[#141413] bg-[#141413] text-white'
                          : 'border-[#E6E5E0] bg-white text-[#2C2C2A] hover:border-[#9E9C96]'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#141413]">
                  Detalles adicionales (ciudad de envío, medidas o referencia)
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Cuéntame si buscas un tamaño específico o la ciudad de entrega..."
                  className="w-full px-3.5 py-2.5 bg-white border border-[#E6E5E0] text-sm text-[#141413] placeholder:text-[#8E8D88] focus:outline-none focus:border-[#141413] resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <a
                  href={buildWhatsAppUrl(composedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSubmittedNotice(true)}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-[#15613B] text-white text-sm font-medium hover:bg-[#104D2F] transition-colors whitespace-nowrap shrink-0"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Enviar consulta por WhatsApp</span>
                </a>
                <a
                  href={`mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(`Consulta: ${selectedPiece}`)}&body=${encodeURIComponent(composedMessage)}`}
                  className="text-xs font-medium text-[#575652] hover:text-[#141413] underline underline-offset-4 whitespace-nowrap"
                >
                  O enviar por correo electrónico
                </a>
              </div>

              {submittedNotice && (
                <div className="flex items-center gap-2 pt-2 text-xs text-[#15613B]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Consulta lista en WhatsApp con los detalles de tu selección.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

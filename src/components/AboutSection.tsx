import React from 'react';
import { buildWhatsAppUrl } from '../data/artworks';
import { WhatsAppIcon } from './WhatsAppIcon';

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre-mi" className="py-20 lg:py-28 border-t border-[#E6E5E0] bg-[#F7F7F5]">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Atelier Graphic & Materials */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-[#E6E5E0] p-6 sm:p-8">
              <div className="aspect-[4/3] w-full bg-[#F3F2EE] border border-[#E6E5E0] overflow-hidden">
                <svg
                  viewBox="0 0 400 300"
                  role="img"
                  aria-label="Herramientas de carbonilla vegetal, difuminos y papel algodón del taller"
                  className="w-full h-full"
                >
                  <rect width="400" height="300" fill="#F3F2EE" />
                  {/* Sketchbook sheet */}
                  <rect x="46" y="34" width="240" height="232" fill="#FAF9F6" stroke="#1E1E1C" strokeOpacity="0.2" strokeWidth="1" />
                  {/* Soft charcoal tonal gradient swatch */}
                  <defs>
                    <linearGradient id="swatch-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#141413" stopOpacity="0.88" />
                      <stop offset="45%" stopColor="#3B3A37" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#FAF9F6" stopOpacity="0.05" />
                    </linearGradient>
                  </defs>
                  <rect x="70" y="64" width="180" height="58" fill="url(#swatch-grad)" />
                  <path d="M70 156 Q130 132 195 162 T246 150" fill="none" stroke="#181716" strokeWidth="1.8" strokeOpacity="0.6" />
                  <path d="M70 180 L220 180 M70 198 L175 198" stroke="#181716" strokeWidth="1" strokeOpacity="0.3" />
                  {/* Willow charcoal sticks */}
                  <g transform="rotate(-14 310 150)">
                    <rect x="298" y="42" width="11" height="190" rx="2" fill="#1C1B1A" />
                    <rect x="318" y="58" width="9" height="175" rx="2" fill="#2D2C2A" />
                    <polygon points="338,76 346,76 342,48" fill="#D9D5CC" stroke="#1C1B1A" strokeWidth="0.8" />
                    <rect x="338" y="76" width="8" height="156" fill="#E6E2D8" stroke="#1C1B1A" strokeWidth="0.8" />
                  </g>
                </svg>
              </div>
              <p className="mt-4 text-xs text-[#575652] leading-relaxed">
                Mesa de trabajo · Carbonilla de sauce natural, barras prensadas, difuminos y papel 100% algodón de 300 g/m².
              </p>
            </div>

            <dl className="grid grid-cols-2 gap-6 border-t border-[#E6E5E0] pt-6">
              <div>
                <dt className="text-xs text-[#575652]">Trayectoria</dt>
                <dd className="mt-1 text-2xl font-serif font-medium text-[#141413] tabular-nums">10+ años</dd>
              </div>
              <div>
                <dt className="text-xs text-[#575652]">Soportes</dt>
                <dd className="mt-1 text-2xl font-serif font-medium text-[#141413]">100% Algodón</dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Artist Narrative & Process */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <p className="text-xs text-[#575652] tracking-wide mb-3">
                Sobre Mí
              </p>
              <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#141413] tracking-tight">
                Dibujar con carbón es esculpir la luz desde la sombra
              </h2>
            </div>

            <div className="space-y-4 text-[15px] leading-relaxed text-[#2C2C2A] max-w-2xl">
              <p>
                Soy artista visual especializado en dibujo realista y atmosférico a carbonilla. Mi práctica nace del respeto por los materiales puros: ramas de sauce carbonizadas, lápices de carbón prensado y papeles de algodón sin blanqueadores ópticos que conservan la calidez táctil de cada trazo.
              </p>
              <p>
                Cada obra —ya sea un retrato animal cargado de expresión, un estudio anatómico o una escena arquitectónica silenciosa— busca capturar la presencia íntima del sujeto sin distracciones de color. Trabajo tanto piezas originales de colección como retratos personalizados por encargo a partir de fotografías.
              </p>
            </div>

            {/* 3-Step Acquisition & Commission Process */}
            <div className="border-t border-[#E6E5E0] pt-8">
              <h3 className="text-base font-semibold text-[#141413] mb-6">
                Cómo adquirir una obra o solicitar un encargo
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <div className="text-xs font-medium text-[#575652] tabular-nums mb-1.5">01. Elección</div>
                  <p className="text-sm text-[#2C2C2A] leading-relaxed">
                    Selecciona una obra disponible del catálogo o envíame tu fotografía de referencia por WhatsApp para cotizar un encargo.
                  </p>
                </div>
                <div>
                  <div className="text-xs font-medium text-[#575652] tabular-nums mb-1.5">02. Formato</div>
                  <p className="text-sm text-[#2C2C2A] leading-relaxed">
                    Elige entrega en carpeta rígida con paspartú museográfico o terminación con marco de galería listo para colgar.
                  </p>
                </div>
                <div>
                  <div className="text-xs font-medium text-[#575652] tabular-nums mb-1.5">03. Entrega segura</div>
                  <p className="text-sm text-[#2C2C2A] leading-relaxed">
                    Cada pieza recibe fijado UV mate y viaja protegida con certificado firmado y número de seguimiento.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={buildWhatsAppUrl('Hola, me gustaría consultar sobre un encargo personalizado en carbonilla.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#141413] text-white text-sm font-medium hover:bg-[#2B2A28] transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Consultar por un encargo</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

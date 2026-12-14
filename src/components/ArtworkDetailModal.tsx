import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Package, Check } from 'lucide-react';
import { Artwork, buildWhatsAppUrl } from '../data/artworks';
import { CharcoalStudyPlate } from './CharcoalStudyPlate';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ArtworkDetailModalProps {
  artwork: Artwork | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSelectForContact: (artwork: Artwork, framed: boolean) => void;
}

export const ArtworkDetailModal: React.FC<ArtworkDetailModalProps> = ({
  artwork,
  onClose,
  onPrev,
  onNext,
  onSelectForContact,
}) => {
  const [zoomed, setZoomed] = useState(false);
  const [framedSelected, setFramedSelected] = useState(false);

  useEffect(() => {
    setZoomed(false);
    setFramedSelected(false);
  }, [artwork?.id]);

  useEffect(() => {
    if (!artwork) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [artwork, onClose, onPrev, onNext]);

  if (!artwork) return null;

  const activePrice = framedSelected ? artwork.costs.framedPrice : artwork.costs.originalPrice;
  const formatLabel = framedSelected
    ? 'Con enmarcado galería (roble o negro mate + vidrio antirreflejo)'
    : 'Obra original con paspartú museográfico en carpeta rígida';

  const whatsappMessage = `Hola, me interesa la Obra ${artwork.catalogNumber} "${artwork.title}" (${artwork.dimensions}). Formato elegido: ${formatLabel} ($${activePrice} ${artwork.costs.currency}). ¿Podrías confirmarme disponibilidad y envío?`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="artwork-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/75 p-4 sm:p-6 lg:p-8 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl max-h-[92vh] overflow-y-auto bg-white border border-[#E6E5E0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Controls */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur-xs border-b border-[#E6E5E0]">
          <div className="flex items-center gap-3 text-xs text-[#575652] tabular-nums">
            <span>Obra {artwork.catalogNumber}</span>
            <span aria-hidden="true">·</span>
            <span>{artwork.category}</span>
            <span aria-hidden="true">·</span>
            <span>{artwork.year}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Obra anterior"
              className="inline-flex items-center justify-center w-10 h-10 border border-[#E6E5E0] text-[#141413] hover:bg-[#F7F7F5] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Obra siguiente"
              className="inline-flex items-center justify-center w-10 h-10 border border-[#E6E5E0] text-[#141413] hover:bg-[#F7F7F5] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar ficha de obra"
              className="inline-flex items-center justify-center w-10 h-10 bg-[#141413] text-white hover:bg-[#2B2A28] transition-colors cursor-pointer ml-2"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main 2-Column Accession View */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Museum Plate */}
          <div className="lg:col-span-6 bg-[#F7F7F5] p-6 sm:p-10 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E6E5E0]">
            <div className="relative mx-auto w-full max-w-md bg-white p-5 sm:p-7 border border-[#E6E5E0] shadow-xs">
              <div
                onClick={() => setZoomed((prev) => !prev)}
                className="aspect-[3/4] w-full cursor-zoom-in overflow-hidden"
                title={zoomed ? 'Reducir vista' : 'Acercar para inspeccionar el trazo'}
              >
                <CharcoalStudyPlate
                  variant={artwork.studyVariant}
                  title={artwork.title}
                  imageSrc={artwork.imageSrc}
                  zoomed={zoomed}
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#575652]">
              <span>{artwork.dimensions} · {artwork.availability}</span>
              <button
                type="button"
                onClick={() => setZoomed((prev) => !prev)}
                className="inline-flex items-center gap-2 px-3 py-2 border border-[#E6E5E0] bg-white text-[#141413] hover:bg-[#EFEFED] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {zoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
                <span>{zoomed ? 'Vista completa' : 'Inspeccionar trazo'}</span>
              </button>
            </div>
          </div>

          {/* Right: Prominent Details, Delivery Format & Costs */}
          <div className="lg:col-span-6 p-6 sm:p-10 space-y-8">
            <div>
              <p className="text-xs text-[#575652] tracking-wide mb-2">
                {artwork.subtitle}
              </p>
              <h2
                id="artwork-modal-title"
                className="text-3xl sm:text-4xl font-serif font-medium text-[#141413] tracking-tight"
              >
                {artwork.title}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#2C2C2A]">
                {artwork.description}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#575652]">
                {artwork.artistNotes}
              </p>
            </div>

            {/* Technical Specs */}
            <dl className="border-t border-[#E6E5E0] divide-y divide-[#E6E5E0] text-sm">
              <div className="py-3 grid grid-cols-3 gap-4">
                <dt className="text-[#575652]">Técnica</dt>
                <dd className="col-span-2 text-[#141413] font-medium">{artwork.technique}</dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-4">
                <dt className="text-[#575652]">Dimensiones</dt>
                <dd className="col-span-2 text-[#141413] tabular-nums">{artwork.dimensions}</dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-4">
                <dt className="text-[#575652]">Estado</dt>
                <dd className="col-span-2 text-[#141413]">{artwork.availability}</dd>
              </div>
            </dl>

            {/* Formato de Entrega */}
            <div className="bg-[#F7F7F5] border border-[#E6E5E0] p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#141413]">
                <Package className="w-4 h-4 text-[#575652]" />
                <h3>Formato de entrega</h3>
              </div>
              <ul className="space-y-2 text-sm text-[#2C2C2A]">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#15613B] shrink-0 mt-0.5" />
                  <span><strong className="font-medium text-[#141413]">Soporte:</strong> {artwork.delivery.support}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#15613B] shrink-0 mt-0.5" />
                  <span><strong className="font-medium text-[#141413]">Presentación:</strong> {artwork.delivery.presentation}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#15613B] shrink-0 mt-0.5" />
                  <span><strong className="font-medium text-[#141413]">Enmarcado:</strong> {artwork.delivery.framingOption}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#15613B] shrink-0 mt-0.5" />
                  <span><strong className="font-medium text-[#141413]">Embalaje y despacho:</strong> {artwork.delivery.protection} ({artwork.delivery.shippingTime})</span>
                </li>
              </ul>
            </div>

            {/* Costos y Selección de Formato */}
            <div className="border border-[#E6E5E0] p-5 space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-sm font-semibold text-[#141413]">Costos y adquisición</h3>
                <span className="text-xs text-[#575652] tabular-nums">{artwork.costs.shippingEstimate}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setFramedSelected(false)}
                  className={`p-3.5 text-left border transition-colors cursor-pointer ${
                    !framedSelected
                      ? 'border-[#141413] bg-[#F7F7F5]'
                      : 'border-[#E6E5E0] bg-white hover:bg-[#FAF9F7]'
                  }`}
                >
                  <div className="text-xs text-[#575652]">Sin marco · Paspartú archival</div>
                  <div className="mt-1 text-xl font-serif font-semibold text-[#141413] tabular-nums">
                    ${artwork.costs.originalPrice} {artwork.costs.currency}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setFramedSelected(true)}
                  className={`p-3.5 text-left border transition-colors cursor-pointer ${
                    framedSelected
                      ? 'border-[#141413] bg-[#F7F7F5]'
                      : 'border-[#E6E5E0] bg-white hover:bg-[#FAF9F7]'
                  }`}
                >
                  <div className="text-xs text-[#575652]">Con enmarcado galería</div>
                  <div className="mt-1 text-xl font-serif font-semibold text-[#141413] tabular-nums">
                    ${artwork.costs.framedPrice} {artwork.costs.currency}
                  </div>
                </button>
              </div>

              <p className="text-xs text-[#575652] leading-relaxed">
                {artwork.costs.commissionNote}
              </p>

              {/* WhatsApp & Contact CTAs */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppUrl(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 px-5 py-3 bg-[#15613B] text-white text-sm font-medium hover:bg-[#104D2F] transition-colors whitespace-nowrap shrink-0"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Consultar por WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => onSelectForContact(artwork, framedSelected)}
                  className="inline-flex items-center justify-center px-5 py-3 border border-[#141413] text-[#141413] text-sm font-medium hover:bg-[#F7F7F5] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Solicitar en formulario
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import { useMemo, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { ARTWORKS, Artwork, ArtworkCategory, buildWhatsAppUrl } from './data/artworks';
import { CharcoalStudyPlate } from './components/CharcoalStudyPlate';
import { ArtworkDetailModal } from './components/ArtworkDetailModal';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { WhatsAppIcon } from './components/WhatsAppIcon';

type FilterCategory = 'Todas' | ArtworkCategory;

const FILTER_OPTIONS: FilterCategory[] = [
  'Todas',
  'Fauna',
  'Figura Humana',
  'Naturaleza y Objetos',
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<FilterCategory>('Todas');
  const [activeArtwork, setActiveArtwork] = useState<Artwork | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactArtwork, setContactArtwork] = useState<Artwork | null>(null);
  const [contactFramed, setContactFramed] = useState(false);

  const featuredArtwork = ARTWORKS[0];

  const filteredArtworks = useMemo(() => {
    if (selectedCategory === 'Todas') return ARTWORKS;
    return ARTWORKS.filter((art) => art.category === selectedCategory);
  }, [selectedCategory]);

  const handleOpenPrev = () => {
    if (!activeArtwork) return;
    const idx = ARTWORKS.findIndex((a) => a.id === activeArtwork.id);
    const prevIdx = (idx - 1 + ARTWORKS.length) % ARTWORKS.length;
    setActiveArtwork(ARTWORKS[prevIdx]);
  };

  const handleOpenNext = () => {
    if (!activeArtwork) return;
    const idx = ARTWORKS.findIndex((a) => a.id === activeArtwork.id);
    const nextIdx = (idx + 1) % ARTWORKS.length;
    setActiveArtwork(ARTWORKS[nextIdx]);
  };

  const handleSelectForContact = (artwork: Artwork, framed: boolean) => {
    setContactArtwork(artwork);
    setContactFramed(framed);
    setActiveArtwork(null);
    const el = document.getElementById('contacto');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-[#141413] flex flex-col">
      {/* Top Navigation — Clean 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xs border-b border-[#E6E5E0]">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#inicio"
            className="text-xl sm:text-2xl font-serif font-medium tracking-tight text-[#141413] whitespace-nowrap shrink-0"
          >
            Artes Visuales Carol
          </a>

          {/* Zone 2: Concise Navigation Links */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#575652]"
          >
            <a
              href="#inicio"
              className="hover:text-[#141413] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Inicio
            </a>
            <a
              href="#obras"
              className="hover:text-[#141413] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Obras
            </a>
            <a
              href="#sobre-mi"
              className="hover:text-[#141413] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Sobre Mí
            </a>
            <a
              href="#contacto"
              className="hover:text-[#141413] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Contacto
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl('Hola, quiero consultar por las obras de Artes Visuales Carol.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#15613B] text-white text-xs sm:text-sm font-medium hover:bg-[#104D2F] transition-colors whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-[#E6E5E0] text-[#141413]"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Menú móvil"
            className="md:hidden border-t border-[#E6E5E0] bg-white px-6 py-4 flex flex-col gap-3 text-sm font-medium text-[#141413]"
          >
            <a
              href="#inicio"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5"
            >
              Inicio
            </a>
            <a
              href="#obras"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5"
            >
              Obras
            </a>
            <a
              href="#sobre-mi"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5"
            >
              Sobre Mí
            </a>
            <a
              href="#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5"
            >
              Contacto
            </a>
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Split */}
        <section id="inicio" className="py-14 lg:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
              {/* Left Column: Editorial Introduction */}
              <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
                <p className="text-xs text-[#575652] tracking-wide">
                  Colección Permanente · Dibujo en Carbonilla sobre Papel Algodón
                </p>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-serif font-medium text-[#141413] leading-[1.08] tracking-tight">
                  El trazo esencial de la luz y la sombra
                </h1>

                <p className="text-base sm:text-[17px] leading-relaxed text-[#2C2C2A] max-w-xl">
                  Galería visual de dibujos originales realizados a mano en carbonilla vegetal y prensada. Haz clic en cualquier obra para descubrir su historia, formato de entrega y costo de adquisición.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                  <a
                    href="#obras"
                    className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#141413] text-white text-sm font-medium hover:bg-[#2B2A28] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Explorar 12 Obras</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>

                  <a
                    href={buildWhatsAppUrl('Hola, me interesa conocer más sobre tus dibujos a carbonilla.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-5 py-3 border border-[#E6E5E0] text-[#141413] text-sm font-medium hover:border-[#141413] transition-colors whitespace-nowrap shrink-0"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-[#15613B]" />
                    <span>Consultar por WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Right Column: Featured Charcoal Drawing Plate */}
              <div className="lg:col-span-6 flex flex-col">
                <button
                  type="button"
                  onClick={() => setActiveArtwork(featuredArtwork)}
                  className="group text-left w-full h-full bg-[#F7F7F5] border border-[#E6E5E0] p-6 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#B8B6AE] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#141413]"
                >
                  <div className="bg-white p-4 sm:p-6 border border-[#E6E5E0] shadow-xs">
                    <div className="aspect-[4/4] sm:aspect-[4/4.2] w-full overflow-hidden">
                      <CharcoalStudyPlate
                        variant={featuredArtwork.studyVariant}
                        title={featuredArtwork.title}
                        imageSrc={featuredArtwork.imageSrc}
                        className="group-hover:scale-[1.015] transition-transform duration-200 ease-out"
                      />
                    </div>
                  </div>

                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <div>
                      <div className="text-xs text-[#575652] tabular-nums">
                        Obra destacada {featuredArtwork.catalogNumber} · {featuredArtwork.dimensions}
                      </div>
                      <div className="mt-0.5 text-xl font-serif font-medium text-[#141413]">
                        {featuredArtwork.title}
                      </div>
                    </div>
                    <span className="text-xs font-medium text-[#141413] group-hover:underline underline-offset-4 whitespace-nowrap shrink-0">
                      Ver detalles y costos →
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* 4-Column Specification Strip */}
            <dl className="mt-14 pt-8 border-t border-[#E6E5E0] grid grid-cols-2 lg:grid-cols-4 gap-8">
              <div>
                <dt className="text-xs text-[#575652]">Catálogo curado</dt>
                <dd className="mt-1 text-lg font-serif font-medium text-[#141413] tabular-nums">
                  12 Dibujos individuales
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#575652]">Soporte museográfico</dt>
                <dd className="mt-1 text-lg font-serif font-medium text-[#141413]">
                  Papel algodón 300 g/m²
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#575652]">Entrega protegida</dt>
                <dd className="mt-1 text-lg font-serif font-medium text-[#141413]">
                  Con o sin marco galería
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#575652]">Atención directa</dt>
                <dd className="mt-1 text-lg font-serif font-medium text-[#141413]">
                  Asesoría vía WhatsApp
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Obras Gallery Section — 12 Individual Drawing Spaces */}
        <section id="obras" className="py-20 lg:py-28 border-t border-[#E6E5E0] bg-white">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E6E5E0]">
              <div className="max-w-xl">
                <p className="text-xs text-[#575652] tracking-wide mb-2">
                  Obras
                </p>
                <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[#141413] tracking-tight">
                  Colección de dibujos a carbonilla
                </h2>
                <p className="mt-2.5 text-sm sm:text-[15px] text-[#575652] leading-relaxed">
                  Selecciona cualquier obra para abrir su ficha completa con descripción técnica, formato de entrega y costos.
                </p>
              </div>

              {/* Clean Interactive Category Tabs */}
              <div
                role="tablist"
                aria-label="Filtrar obras por categoría"
                className="flex flex-wrap items-center gap-1.5 bg-[#F7F7F5] p-1 border border-[#E6E5E0]"
              >
                {FILTER_OPTIONS.map((category) => {
                  const count =
                    category === 'Todas'
                      ? ARTWORKS.length
                      : ARTWORKS.filter((a) => a.category === category).length;
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 tabular-nums ${
                        active
                          ? 'bg-white text-[#141413] shadow-xs'
                          : 'text-[#575652] hover:text-[#141413]'
                      }`}
                    >
                      {category} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 12-Space Individual Drawing Grid */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {filteredArtworks.map((artwork) => (
                <article key={artwork.id} className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => setActiveArtwork(artwork)}
                    className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#141413]"
                  >
                    {/* Gallery Mat Frame */}
                    <div className="bg-[#F7F7F5] border border-[#E6E5E0] p-5 sm:p-6 transition-colors duration-200 group-hover:border-[#9E9C96]">
                      <div className="bg-white p-3.5 border border-[#E6E5E0] shadow-xs">
                        <div className="aspect-[3/4] w-full overflow-hidden">
                          <CharcoalStudyPlate
                            variant={artwork.studyVariant}
                            title={artwork.title}
                            imageSrc={artwork.imageSrc}
                            className="transition-transform duration-200 ease-out group-hover:scale-[1.02]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Clean Unboxed Metadata & Title */}
                    <div className="mt-4 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-[#575652] tabular-nums">
                        <span>Obra {artwork.catalogNumber}</span>
                        <span aria-hidden="true">·</span>
                        <span>{artwork.dimensions}</span>
                        <span aria-hidden="true">·</span>
                        <span>{artwork.availability}</span>
                      </div>

                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-2xl font-serif font-medium text-[#141413] group-hover:underline underline-offset-4">
                          {artwork.title}
                        </h3>
                        <span className="text-sm font-medium text-[#141413] tabular-nums whitespace-nowrap shrink-0">
                          ${artwork.costs.originalPrice} {artwork.costs.currency}
                        </span>
                      </div>

                      <p className="text-sm text-[#575652] line-clamp-1">
                        {artwork.subtitle}
                      </p>

                      <div className="pt-1 text-xs font-medium text-[#141413] opacity-80 group-hover:opacity-100 transition-opacity">
                        Ver detalles, entrega y costos →
                      </div>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Sobre Mí Section */}
        <AboutSection />

        {/* Contacto Section */}
        <ContactSection
          preselectedArtwork={contactArtwork}
          preselectedFramed={contactFramed}
        />
      </main>

      {/* Quiet Museum Footer */}
      <footer className="border-t border-[#E6E5E0] bg-[#FAF9F7] py-10">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="font-serif text-lg font-medium text-[#141413]">
              Artes Visuales Carol
            </div>
            <p className="mt-1 text-xs text-[#575652]">
              Dibujos originales a carbonilla · Envíos certificados y encargos a medida.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#575652]">
            <a href="#obras" className="hover:text-[#141413] transition-colors">
              Obras
            </a>
            <a href="#sobre-mi" className="hover:text-[#141413] transition-colors">
              Sobre Mí
            </a>
            <a href="#contacto" className="hover:text-[#141413] transition-colors">
              Contacto
            </a>
            <a
              href={buildWhatsAppUrl('Hola, quiero consultar por la galería Artes Visuales Carol.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#15613B] hover:underline"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Artwork Detail Modal */}
      <ArtworkDetailModal
        artwork={activeArtwork}
        onClose={() => setActiveArtwork(null)}
        onPrev={handleOpenPrev}
        onNext={handleOpenNext}
        onSelectForContact={handleSelectForContact}
      />
    </div>
  );
}

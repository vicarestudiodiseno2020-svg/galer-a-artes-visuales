export type ArtworkCategory = 'Fauna' | 'Figura Humana' | 'Naturaleza y Objetos';

export type StudyVariant =
  | 'photo-cat'
  | 'hound'
  | 'owl'
  | 'fox'
  | 'horse'
  | 'hands'
  | 'portrait'
  | 'dancer'
  | 'vessel'
  | 'olive'
  | 'iris'
  | 'arch';

export interface ArtworkDeliveryFormat {
  support: string;
  presentation: string;
  framingOption: string;
  shippingTime: string;
  protection: string;
}

export interface ArtworkCosts {
  originalPrice: number;
  framedPrice: number;
  shippingEstimate: string;
  currency: string;
  commissionNote: string;
}

export interface Artwork {
  id: string;
  catalogNumber: string;
  title: string;
  subtitle: string;
  category: ArtworkCategory;
  year: number;
  dimensions: string;
  technique: string;
  availability: 'Original disponible' | 'Edición disponible' | 'Bajo encargo similar';
  imageSrc?: string;
  studyVariant: StudyVariant;
  description: string;
  artistNotes: string;
  delivery: ArtworkDeliveryFormat;
  costs: ArtworkCosts;
}

export const WHATSAPP_NUMBER = '59892699796';
export const WHATSAPP_DISPLAY = '+598 92 699 796';
export const STUDIO_EMAIL = 'hola@tallercarbonilla.com';
export const STUDIO_INSTAGRAM = '@tallercarbonilla';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const ARTWORKS: Artwork[] = [
  {
    id: 'obra-01',
    catalogNumber: '01',
    title: 'Mirada Felina',
    subtitle: 'Retrato realista de gato atigrado',
    category: 'Fauna',
    year: 2026,
    dimensions: '30 × 40 cm',
    technique: 'Carbonilla vegetal, lápiz carbón prensado y goma moldeable',
    availability: 'Original disponible',
    imageSrc: '/assets/aistudio/WhatsApp_Image_2026-08-29_at_6.37.44_PM__1__281978c6.jpeg',
    studyVariant: 'photo-cat',
    description:
      'Estudio frontal centrado en la intensidad de los ojos felinos y la suavidad escalonada del pelaje. Cada mechón y bigote fue trabajado por sustracción sobre capas difuminadas de carbón suave para capturar la profundidad de la mirada.',
    artistNotes:
      'Pieza principal de la serie de retratos animales. Sellada con fijador profesional mate no amarilleante y firmada a mano en el margen inferior derecho.',
    delivery: {
      support: 'Papel Fabriano Artistico 100% algodón, 300 g/m² grano fino',
      presentation: 'Paspartú museográfico blanco hueso libre de ácido + certificado de autenticidad firmado',
      framingOption: 'Opcional con marco box en madera de roble natural o negro mate con vidrio antirreflejo',
      shippingTime: '3 a 5 días hábiles (nacional) · 7 a 12 días (internacional)',
      protection: 'Carpeta rígida de doble pared con papel cristal protector anti-fricción',
    },
    costs: {
      originalPrice: 180,
      framedPrice: 245,
      shippingEstimate: '$18 USD envío certificado',
      currency: 'USD',
      commissionNote: 'Retrato personalizado de mascota en este mismo formato desde $195 USD.',
    },
  },
  {
    id: 'obra-02',
    catalogNumber: '02',
    title: 'Silencio del Galgo',
    subtitle: 'Perfil anatómico canino en alto contraste',
    category: 'Fauna',
    year: 2026,
    dimensions: '35 × 50 cm',
    technique: 'Carbonilla de sauce y barra de carbón comprimido',
    availability: 'Original disponible',
    studyVariant: 'hound',
    description:
      'Perfil sereno de un galgo en reposo, donde la línea continua del hocico y el cuello se funde con sombras aterciopeladas. El fondo ligeramente velado acentúa la nobleza de la silueta.',
    artistNotes:
      'Trabajado en tres sesiones con difumino de papel prensado para lograr transiciones limpias sin brillo metálico.',
    delivery: {
      support: 'Papel Canson Edition 100% algodón, 320 g/m²',
      presentation: 'Paspartú archival biselado a 45° + ficha técnica numerada',
      framingOption: 'Opcional en marco de fresno ebonizado con cristal museo',
      shippingTime: '3 a 5 días hábiles (nacional) · 7 a 12 días (internacional)',
      protection: 'Embalaje plano reforzado con cantoneras rígidas y sello hermético',
    },
    costs: {
      originalPrice: 210,
      framedPrice: 280,
      shippingEstimate: '$20 USD envío certificado',
      currency: 'USD',
      commissionNote: 'Disponible también en formato 50 × 70 cm bajo pedido.',
    },
  },
  {
    id: 'obra-03',
    catalogNumber: '03',
    title: 'Lechuza Nocturna',
    subtitle: 'Estudio de plumaje en claroscuro',
    category: 'Fauna',
    year: 2025,
    dimensions: '30 × 40 cm',
    technique: 'Carbón vegetal y creta blanca sobre papel tono piedra',
    availability: 'Original disponible',
    studyVariant: 'owl',
    description:
      'Composición vertical que explora las texturas geométricas del rostro acorazonado de la lechuza común. Los toques puntuales de creta blanca aportan luminosidad natural al plumaje.',
    artistNotes:
      'El contraste entre el negro profundo del entorno y las plumas claras resalta la quietud de las aves rapaces.',
    delivery: {
      support: 'Papel Hahnemühle Ingres 100 g/m² montado sobre cartón conservación',
      presentation: 'Carpeta de presentación archival con certificado firmado al dorso',
      framingOption: 'Opcional con marco minimalista en nogal y paspartú marfil',
      shippingTime: '3 a 5 días hábiles (nacional) · 7 a 12 días (internacional)',
      protection: 'Doble cubierta anti-humedad y tablero rígido de protección',
    },
    costs: {
      originalPrice: 175,
      framedPrice: 240,
      shippingEstimate: '$18 USD envío certificado',
      currency: 'USD',
      commissionNote: 'Pieza única. No se realizarán reproducciones seriadas.',
    },
  },
  {
    id: 'obra-04',
    catalogNumber: '04',
    title: 'Manos en Reposo',
    subtitle: 'Estudio académico de luz cenital',
    category: 'Figura Humana',
    year: 2026,
    dimensions: '40 × 50 cm',
    technique: 'Carbonilla gruesa, difumino y polvo de carbón',
    availability: 'Original disponible',
    studyVariant: 'hands',
    description:
      'Dos manos entrelazadas bajo una fuente de luz lateral suave. El dibujo prioriza el volumen escultórico de los nudillos, tendones y pliegues de la piel mediante veladuras sucesivas.',
    artistNotes:
      'Inspirado en cuadernos de anatomía clásica con un encuadre contemporáneo limpio.',
    delivery: {
      support: 'Papel Arches Velin 250 g/m² prensado en frío',
      presentation: 'Incluye paspartú neutro de 5 cm y certificado firmado',
      framingOption: 'Opcional en marco de aluminio anodizado negro o roble claro',
      shippingTime: '4 a 6 días hábiles (nacional) · 8 a 14 días (internacional)',
      protection: 'Caja plana a medida con amortiguación perimetral',
    },
    costs: {
      originalPrice: 230,
      framedPrice: 305,
      shippingEstimate: '$22 USD envío certificado',
      currency: 'USD',
      commissionNote: 'Posibilidad de encargar dípticos de estudio anatómico.',
    },
  },
  {
    id: 'obra-05',
    catalogNumber: '05',
    title: 'Ánfora y Sombra',
    subtitle: 'Naturaleza muerta minimalista',
    category: 'Naturaleza y Objetos',
    year: 2025,
    dimensions: '28 × 38 cm',
    technique: 'Carbonilla prensada y esfumado en seco',
    availability: 'Original disponible',
    studyVariant: 'vessel',
    description:
      'Vasija artesanal de cerámica sobre mesa desnuda, proyectando una sombra alargada y suave. La austeridad del encuadre invita a observar las sutiles gradaciones de gris entre la arcilla y la pared.',
    artistNotes:
      'Ejercicio de síntesis tonal usando únicamente tres valores principales de carbón.',
    delivery: {
      support: 'Papel Fabriano Rosaspina 220 g/m² blanco natural',
      presentation: 'Sobre archival con sello seco del taller y firma autógrafa',
      framingOption: 'Opcional con marco delgado en madera de haya natural',
      shippingTime: '2 a 4 días hábiles (nacional) · 7 a 10 días (internacional)',
      protection: 'Lámina separadora libre de ácido y cartón corrugado triple',
    },
    costs: {
      originalPrice: 145,
      framedPrice: 205,
      shippingEstimate: '$15 USD envío certificado',
      currency: 'USD',
      commissionNote: 'Ideal para espacios minimalistas o en composición de tres piezas.',
    },
  },
  {
    id: 'obra-06',
    catalogNumber: '06',
    title: 'Olivo Centenario',
    subtitle: 'Corteza retorcida y follaje plateado',
    category: 'Naturaleza y Objetos',
    year: 2026,
    dimensions: '42 × 59 cm',
    technique: 'Carbonilla en barra Nitram y lápiz 6B',
    availability: 'Original disponible',
    studyVariant: 'olive',
    description:
      'Tronco antiguo dibujado al aire libre en sus primeros bocetos y finalizado en taller. Los surcos profundos de la madera contrastan con la ligereza aérea de las ramas superiores.',
    artistNotes:
      'Obra de formato amplio pensada para ser el punto focal de una sala o estudio.',
    delivery: {
      support: 'Papel Somerset Velvet 300 g/m² con barbas naturales',
      presentation: 'Paspartú flotante que deja ver las barbas artesanales del papel',
      framingOption: 'Opcional con marco caja en roble europeo macizo',
      shippingTime: '5 a 7 días hábiles (nacional) · 10 a 15 días (internacional)',
      protection: 'Embalaje rígido de madera liviana o tubo profesional de alta densidad',
    },
    costs: {
      originalPrice: 270,
      framedPrice: 360,
      shippingEstimate: '$25 USD envío certificado',
      currency: 'USD',
      commissionNote: 'Incluye registro fotográfico del proceso de creación.',
    },
  },
  {
    id: 'obra-07',
    catalogNumber: '07',
    title: 'Zorro en Invierno',
    subtitle: 'Descanso sobre nieve sugerida',
    category: 'Fauna',
    year: 2025,
    dimensions: '30 × 40 cm',
    technique: 'Carbonilla vegetal suave y lápiz carbón extra oscuro',
    availability: 'Original disponible',
    studyVariant: 'fox',
    description:
      'El zorro acurrucado utiliza el blanco puro del papel como nieve intacta. El contraste entre el hocico atento y la cola esponjosa equilibra el peso visual en la zona inferior.',
    artistNotes:
      'Ejemplo puro de economía de medios: más del 45% de la superficie permanece en papel virgen.',
    delivery: {
      support: 'Papel Canson Mi-Teintes Touch / Algodón 300 g/m²',
      presentation: 'Paspartú archival blanco cálido + certificado del taller',
      framingOption: 'Opcional en marco negro mate fino (1.5 cm de frente)',
      shippingTime: '3 a 5 días hábiles (nacional) · 7 a 12 días (internacional)',
      protection: 'Carpeta rígida sellada con protección contra humedad',
    },
    costs: {
      originalPrice: 170,
      framedPrice: 235,
      shippingEstimate: '$18 USD envío certificado',
      currency: 'USD',
      commissionNote: 'Puede encargarse en formato apaisado 40 × 30 cm.',
    },
  },
  {
    id: 'obra-08',
    catalogNumber: '08',
    title: 'Perfil en Penumbra',
    subtitle: 'Retrato femenino de contraluz suave',
    category: 'Figura Humana',
    year: 2026,
    dimensions: '35 × 45 cm',
    technique: 'Polvo de carbón aplicado con brocha y carbonilla fina',
    availability: 'Original disponible',
    studyVariant: 'portrait',
    description:
      'Rostro visto de tres cuartos emergiendo de un fondo atmosférico de carbón esfumado. La luz acaricia el pómulo, el puente nasal y el cuello, dejando el cabello integrado a la sombra.',
    artistNotes:
      'Técnica mixta de veladura seca que aporta una textura similar al grabado a la manera negra.',
    delivery: {
      support: 'Papel Fabriano Artistico 300 g/m² prensado en caliente',
      presentation: 'Paspartú museográfico y ficha firmada',
      framingOption: 'Opcional con marco en nogal aceitado y vidrio museo',
      shippingTime: '3 a 5 días hábiles (nacional) · 7 a 12 días (internacional)',
      protection: 'Embalaje plano con refuerzo de fibra y papel seda neutro',
    },
    costs: {
      originalPrice: 220,
      framedPrice: 295,
      shippingEstimate: '$20 USD envío certificado',
      currency: 'USD',
      commissionNote: 'Referencia directa para retratos humanos personalizados por encargo.',
    },
  },
  {
    id: 'obra-09',
    catalogNumber: '09',
    title: 'Arco del Claustro',
    subtitle: 'Estudio arquitectónico de mediodía',
    category: 'Naturaleza y Objetos',
    year: 2025,
    dimensions: '30 × 42 cm',
    technique: 'Carbonilla recta, escuadra suave y goma técnica',
    availability: 'Edición disponible',
    studyVariant: 'arch',
    description:
      'Geometría silenciosa de un arco de piedra bajo el sol vertical. Las sombras proyectadas cortan el pavimento en diagonal, resaltando la textura porosa de la mampostería.',
    artistNotes:
      'Original reservado; disponible en serie Giclée Fine Art de 15 ejemplares intervenidos a mano con carbonilla.',
    delivery: {
      support: 'Papel Hahnemühle Photo Rag 308 g/m² con retoque manual de carbón',
      presentation: 'Edición numerada y firmada (1/15) con paspartú incluido',
      framingOption: 'Opcional con marco minimalista blanco galería o roble',
      shippingTime: '2 a 4 días hábiles (nacional) · 6 a 10 días (internacional)',
      protection: 'Carpeta archival rígida con sello de edición limitada',
    },
    costs: {
      originalPrice: 120,
      framedPrice: 185,
      shippingEstimate: '$15 USD envío certificado',
      currency: 'USD',
      commissionNote: 'Precio correspondiente a edición limitada retocada a mano.',
    },
  },
  {
    id: 'obra-10',
    catalogNumber: '10',
    title: 'Busto Equino',
    subtitle: 'Fuerza y tensión en el cuello del caballo',
    category: 'Fauna',
    year: 2026,
    dimensions: '50 × 65 cm',
    technique: 'Carbonilla vegetal gruesa y carbón comprimido 4B',
    availability: 'Original disponible',
    studyVariant: 'horse',
    description:
      'Gran formato que captura el giro súbito de un caballo de crin suelta. Los trazos gestuales largos marcan la dirección del movimiento y la musculatura del pecho.',
    artistNotes:
      'Una de las piezas más expresivas de la colección, combinando realismo anatómico con trazo suelto.',
    delivery: {
      support: 'Papel Arches 300 g/m² grano satinado',
      presentation: 'Paspartú de conservación + certificado de obra única',
      framingOption: 'Opcional en marco roble teñido o entrega en tubo rígido para enmarcar en destino',
      shippingTime: '5 a 7 días hábiles (nacional) · 10 a 14 días (internacional)',
      protection: 'Envío asegurado puerta a puerta con seguimiento',
    },
    costs: {
      originalPrice: 290,
      framedPrice: 385,
      shippingEstimate: '$28 USD envío certificado',
      currency: 'USD',
      commissionNote: 'Posibilidad de realizar estudios equinos sobre fotografías proporcionadas por el cliente.',
    },
  },
  {
    id: 'obra-11',
    catalogNumber: '11',
    title: 'Lirio en Agua',
    subtitle: 'Transparencia botánica en monocromo',
    category: 'Naturaleza y Objetos',
    year: 2026,
    dimensions: '25 × 35 cm',
    technique: 'Lápiz carbonilla fino y difumino de precisión',
    availability: 'Original disponible',
    studyVariant: 'iris',
    description:
      'Estudio botánico delicado de un lirio silvestre en florero de vidrio. Los pétalos presentan nervaduras finísimas logradas con mina afilada sobre una base tenue de grafito y carbón.',
    artistNotes:
      'Formato íntimo diseñado para rincones de lectura, dormitorios o colecciones personales.',
    delivery: {
      support: 'Papel Fabriano 300 g/m² grano fino libre de ácido',
      presentation: 'Incluye paspartú listo para marco estándar 30 × 40 cm',
      framingOption: 'Opcional en marco fino de fresno natural',
      shippingTime: '2 a 4 días hábiles (nacional) · 6 a 10 días (internacional)',
      protection: 'Sobre rígido anti-doblez con papel glassine',
    },
    costs: {
      originalPrice: 135,
      framedPrice: 190,
      shippingEstimate: '$15 USD envío certificado',
      currency: 'USD',
      commissionNote: 'Disponible para envío inmediato listo para regalar.',
    },
  },
  {
    id: 'obra-12',
    catalogNumber: '12',
    title: 'Espalda en Movimiento',
    subtitle: 'Torsión y equilibrio de figura',
    category: 'Figura Humana',
    year: 2026,
    dimensions: '40 × 55 cm',
    technique: 'Carbonilla de vid, fusain suave y borrado selectivo',
    availability: 'Bajo encargo similar',
    studyVariant: 'dancer',
    description:
      'Estudio de torso femenino de espaldas con foco en la línea de la columna vertebral y los omóplatos. El trazo ágil conserva las líneas constructivas originales como parte estética de la obra.',
    artistNotes:
      'Obra de estudio perteneciente al archivo del taller; se realiza una nueva versión única bajo encargo.',
    delivery: {
      support: 'Papel Canson Heritage 300 g/m² 100% algodón',
      presentation: 'Obra original ejecutada bajo pedido en 10 días + certificado',
      framingOption: 'Opcional con enmarcado galería en negro o madera natural',
      shippingTime: '10 a 14 días de elaboración + envío certificado',
      protection: 'Carpeta rígida de conservación con fijado UV definitivo',
    },
    costs: {
      originalPrice: 240,
      framedPrice: 320,
      shippingEstimate: '$22 USD envío certificado',
      currency: 'USD',
      commissionNote: 'Se envían avances fotográficos del boceto antes del acabado final.',
    },
  },
];

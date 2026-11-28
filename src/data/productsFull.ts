// Lista única de productos: se usa en el inicio, en el catálogo y en la cotización.
// Para cambiar un texto, una foto o una presentación, hágalo solo aquí.

export const PRODUCT_GROUPS = ["Waipe y paños", "Solventes", "Aseo y empaque"] as const;
export type ProductGroup = (typeof PRODUCT_GROUPS)[number];

export type Product = {
  group: ProductGroup;
  id: number;
  slug: string;
  name: string;
  category: string;
  badge: string | null;
  shortDescription: string;
  fullDescription: string;
  /** Si no hay foto, se muestra un recuadro ilustrado. */
  image: string | null;
  presentations: string[];
};

export const productsFull: Product[] = [
  {
    id: 0,
    slug: "waipe-tipo-carpeta",
    group: "Waipe y paños",
    name: "Waipe Tipo Carpeta",
    category: "Fabricación Propia",
    badge: "FABRICADO",
    shortDescription: "Fabricamos nuestro propio Waipe tipo carpeta: paño industrial resistente, ideal para limpieza de maquinaria, talleres y superficies de alta demanda.",
    fullDescription: "Fabricamos nuestro propio Waipe tipo carpeta, un paño industrial de alta resistencia diseñado para las exigencias del sector industrial. Ideal para limpieza de maquinaria pesada, talleres mecánicos y superficies de alta demanda. Su textura absorbente y durabilidad lo convierten en la opción preferida de empresas que buscan calidad y rendimiento en cada jornada de trabajo.",
    image: "/img/waipe-carpeta.webp",
    presentations: ["Bulto x 25kg"],
  },
  {
    id: 7,
    slug: "waipe-blanco",
    group: "Waipe y paños",
    name: "Waipe Blanco",
    category: "Fabricación Propia",
    badge: "FABRICADO",
    shortDescription: "Fabricamos Waipe blanco de alta calidad, suave y absorbente, para limpieza de precisión en superficies delicadas, industria textil y uso general.",
    fullDescription: "Nuestro Waipe blanco combina suavidad y alta capacidad de absorción, perfecto para limpieza de precisión en superficies delicadas. Utilizado ampliamente en la industria textil, sector automotriz y aplicaciones donde se requiere un acabado limpio sin dejar residuos ni pelusa.",
    image: "/img/waipe-blanco.webp",
    presentations: ["Bulto x 25kg"],
  },
  {
    id: 1,
    slug: "wypall-x70",
    group: "Waipe y paños",
    name: "Wypall-X70",
    category: "Toallas Industriales",
    badge: "PREMIUM",
    shortDescription: "Paños industriales de alta resistencia para limpieza en ambientes exigentes. Absorción superior, durabilidad comprobada y reutilizables.",
    fullDescription: "Los paños Wypall-X70 están diseñados para ambientes industriales exigentes, ofreciendo absorción superior y durabilidad comprobada. Son reutilizables, lo que los hace una inversión inteligente para talleres, plantas de manufactura y centros de mantenimiento que buscan eficiencia sin sacrificar calidad.",
    image: "/img/wypall-x70.webp",
    presentations: ["Caja x 6 unidades", "Rollo individual"],
  },
  {
    id: 2,
    slug: "thinner",
    group: "Solventes",
    name: "Thinner",
    category: "Diluyente Industrial",
    badge: null,
    shortDescription: "Diluyente de alta calidad para pinturas, lacas y esmaltes. Formulación optimizada para resultados profesionales en todo tipo de superficies.",
    fullDescription: "Nuestro thinner ofrece una formulación optimizada para diluir pinturas, lacas y esmaltes, garantizando resultados profesionales en todo tipo de superficies. Ideal para talleres de pintura automotriz, ebanistería e industria en general.",
    image: "/img/thinner.webp",
    presentations: ["Galón", "Caneca x 5 galones"],
  },
  {
    id: 3,
    slug: "varsol",
    group: "Solventes",
    name: "Varsol",
    category: "Solvente Mineral",
    badge: null,
    shortDescription: "Solvente derivado del petróleo, ideal para desengrase y limpieza profunda de maquinaria, equipos y superficies metálicas.",
    fullDescription: "El varsol es un solvente derivado del petróleo, perfecto para desengrase y limpieza profunda de maquinaria, equipos y superficies metálicas. Ampliamente utilizado en talleres mecánicos y plantas industriales por su efectividad y bajo costo operativo.",
    image: "/img/varsol.webp",
    presentations: ["Galón", "Caneca x 5 galones"],
  },
  {
    id: 4,
    slug: "alcohol",
    group: "Solventes",
    name: "Alcohol",
    category: "Isopropílico 96°",
    badge: "96°",
    shortDescription: "Alcohol de alta pureza para desinfección de superficies, limpieza de circuitos electrónicos y aplicaciones de laboratorio.",
    fullDescription: "Nuestro alcohol isopropílico al 96° ofrece alta pureza para desinfección de superficies, limpieza de circuitos electrónicos y aplicaciones de laboratorio. Evapora rápidamente sin dejar residuos, ideal para uso industrial y sanitario.",
    image: "/img/alcohol.webp",
    presentations: ["Galón", "Caneca x 5 galones"],
  },
  {
    id: 5,
    slug: "xilol",
    group: "Solventes",
    name: "Xilol",
    category: "Solvente Aromático",
    badge: null,
    shortDescription: "Solvente de base aromática ampliamente utilizado en pinturas, barnices, resinas y como agente de limpieza industrial especializado.",
    fullDescription: "El xilol es un solvente de base aromática ampliamente utilizado en la formulación de pinturas, barnices y resinas. También funciona como agente de limpieza industrial especializado, siendo esencial en procesos de manufactura y acabados.",
    image: "/img/xilol.webp",
    presentations: ["Galón", "Caneca x 5 galones"],
  },
  {
    id: 6,
    slug: "aseo-general",
    group: "Aseo y empaque",
    name: "Aseo General",
    category: "Línea de Limpieza",
    badge: "LÍNEA",
    shortDescription: "Línea completa de productos de aseo para entornos industriales, comerciales y domésticos. Desengrasantes, multiusos y más.",
    fullDescription: "Línea completa de productos de aseo para entornos industriales, comerciales y domésticos. Desengrasantes, multiusos y más. Cuéntenos qué necesita y le cotizamos.",
    image: null,
    presentations: [],
  },
  {
    id: 8,
    slug: "cintas-stretch",
    group: "Aseo y empaque",
    name: "Cintas Stretch",
    category: "Embalaje Industrial",
    badge: null,
    shortDescription: "Cinta stretch de alta resistencia para embalaje, paletizado y protección de mercancía durante transporte y almacenamiento.",
    fullDescription: "Stretch film (o película estirable) es una película plástica de polietileno de alta elongación utilizada principalmente para envolver, compactar y asegurar mercancías sobre estibas o palets.",
    image: "/img/cintas-stretch.webp",
    presentations: ["Estándar", "Otras dimensiones bajo cotización"],
  },
];

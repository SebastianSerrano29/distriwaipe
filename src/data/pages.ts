// Título y descripción de cada página. Se usan en el navegador y también al generar
// el HTML de cada página, para que WhatsApp y Facebook muestren la vista previa correcta.

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  /** Título más corto para la vista previa al compartir (opcional). */
  shareTitle?: string;
};

export const PAGES: Record<"home" | "productos" | "nosotros" | "preguntas" | "contacto" | "privacidad", PageMeta> = {
  home: {
    path: "/",
    title: "Distriwaipe - Fabricación de Waipe y Solventes Industriales en Cali",
    shareTitle: "Distriwaipe - Waipe y Solventes en Cali",
    description: "Fabricamos y distribuimos waipe tipo carpeta, waipe blanco, Wypall-X70, Thinner, Varsol, Xilol y cintas stretch en Cali, Colombia. Domicilio gratis en Cali.",
  },
  productos: {
    path: "/productos",
    title: "Catálogo de Productos - Waipe y Solventes | Distriwaipe",
    description: "Catálogo de Distriwaipe en Cali: waipe tipo carpeta y blanco, Wypall-X70, Thinner, Varsol, alcohol isopropílico, Xilol y cintas stretch, con sus presentaciones.",
  },
  nosotros: {
    path: "/nosotros",
    title: "Quiénes somos - Fabricantes de waipe en Cali | Distriwaipe",
    description: "Distriwaipe es una microempresa colombiana que fabrica waipe en Cali desde 2003 y comercializa solventes y diluyentes.",
  },
  preguntas: {
    path: "/preguntas",
    title: "Preguntas frecuentes - Pedidos y entregas | Distriwaipe",
    description: "Pedido mínimo, entregas en Cali y alrededores, tiempos de entrega y precios por mayor en Distriwaipe.",
  },
  contacto: {
    path: "/contacto",
    title: "Contacto y cotizaciones en Cali | Distriwaipe",
    description: "Cotice waipe, solventes y cintas stretch. Teléfono 314 896 1094, bodega y oficina en Cali.",
  },
  privacidad: {
    path: "/privacidad",
    title: "Política de tratamiento de datos | Distriwaipe",
    description: "Cómo Distriwaipe usa y protege los datos personales de sus clientes, según la Ley 1581 de 2012.",
  },
};

import ContactSection from "../app/sections/ContactSection";
import { usePageMeta } from "../app/seo";

export default function Contacto() {
  usePageMeta({
    title: "Contacto y cotizaciones en Cali | Distriwaipe",
    description: "Cotice waipe, solventes y productos de aseo. Teléfono 314 896 1094, bodega y oficina en Cali.",
    path: "/contacto",
  });

  return (
    <main className="pt-16">
      <ContactSection asPage />
    </main>
  );
}

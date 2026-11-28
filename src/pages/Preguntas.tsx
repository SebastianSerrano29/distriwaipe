import { ArrowRight } from "lucide-react";
import FaqSection from "../app/sections/FaqSection";
import { generalWhatsappLink } from "../app/whatsapp";
import { usePageMeta } from "../app/seo";
import { PAGES } from "../data/pages";

export default function Preguntas() {
  usePageMeta(PAGES.preguntas);

  return (
    <main className="pt-16">
      <FaqSection asPage />
      <p className="px-6 pt-6 pb-10 text-center text-foreground/80">
        ¿No encontró su respuesta?{" "}
        <a
          href={generalWhatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
        >
          Pregúntenos por WhatsApp <ArrowRight size={14} aria-hidden="true" />
        </a>
      </p>
    </main>
  );
}

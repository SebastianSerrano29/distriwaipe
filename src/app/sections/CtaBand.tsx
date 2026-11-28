import { Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "../../data/company";
import Reveal from "../components/Reveal";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { generalWhatsappLink } from "../whatsapp";

export default function CtaBand() {
  // Tarjeta sobre el fondo claro, para que el naranja no corte la página de lado a lado.
  return (
      <section className="bg-background py-12">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-[#ff8c2a] text-white shadow-xl shadow-accent/25 px-6 py-10 md:px-12 flex flex-col lg:flex-row items-center justify-between gap-7 text-center lg:text-left">
              <span aria-hidden="true" className="absolute -top-24 -right-16 w-64 h-64 rounded-full bg-white/10" />
              <span aria-hidden="true" className="absolute -bottom-28 -left-10 w-56 h-56 rounded-full bg-white/10" />
              <div className="relative">
                <h2 className="font-display !font-black uppercase !text-3xl md:!text-4xl !leading-none">
                  ¿Necesita waipe o solventes?
                </h2>
                <p className="mt-3 font-medium">Domicilio gratis en Cali y alrededores. Pida desde 1 unidad.</p>
              </div>
              <div className="relative flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <a href={generalWhatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary rounded-full !px-7 !py-4 whitespace-nowrap">
                  <WhatsAppIcon size={18} /> Escribir ahora
                </a>
                <a href={PHONE_TEL} className="btn btn-light rounded-full !px-7 !py-4 whitespace-nowrap">
                  <Phone size={16} aria-hidden="true" /> {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
  );
}

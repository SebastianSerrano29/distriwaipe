import { Phone } from "lucide-react";
import { PHONE_DISPLAY, PHONE_TEL } from "../../data/company";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { generalWhatsappLink } from "../whatsapp";

export default function CtaBand() {
  return (
      <section className="bg-accent text-white">
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
          <div>
            <h2 className="font-display !font-black uppercase !text-3xl md:!text-4xl !leading-none">
              ¿Necesita waipe o solventes?
            </h2>
            <p className="mt-2 font-medium">Domicilio gratis en Cali y alrededores. Pida desde 1 unidad.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <a href={generalWhatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary !px-7 !py-4">
              <WhatsAppIcon size={18} /> Escribir ahora
            </a>
            <a href={PHONE_TEL} className="btn btn-light !px-7 !py-4">
              <Phone size={16} aria-hidden="true" /> {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>
  );
}

import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { EMAIL, HOURS, OFFICE, PHONE_DISPLAY, PHONE_TEL, WAREHOUSE } from "../../data/company";
import ContactForm from "../components/ContactForm";
import LocationsMap from "../components/LocationsMap";
import OpenStatus from "../components/OpenStatus";
import Eyebrow from "./Eyebrow";

export default function ContactSection({ asPage = false }: { asPage?: boolean }) {
  const Title = asPage ? "h1" : "h2";

  return (
      <section id="contacto" className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <Eyebrow>Contacto</Eyebrow>
            <Title className="font-display !font-black text-primary !text-4xl md:!text-5xl uppercase !leading-none mb-6">
              Solicite su cotización
            </Title>
            <p className="text-muted-foreground leading-relaxed mb-10">
              Contáctenos para conocer precios, disponibilidad y condiciones de entrega. Atendemos
              pedidos al detal y al por mayor con la mayor rapidez.
            </p>

            <div className="space-y-6">
              {[
                { icon: Phone, label: "Teléfono", val: PHONE_DISPLAY, href: PHONE_TEL, hint: "Toque para llamar" },
                { icon: Mail, label: "Correo electrónico", val: EMAIL, href: `mailto:${EMAIL}`, hint: "Toque para escribir" },
                { icon: MapPin, label: WAREHOUSE.label, val: WAREHOUSE.text, href: WAREHOUSE.url, hint: "Ver en Google Maps" },
                { icon: MapPin, label: OFFICE.label, val: OFFICE.text, href: OFFICE.url, hint: "Ver en Google Maps" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex items-start gap-4 group"
                >
                  <span className="w-11 h-11 bg-accent/10 group-hover:bg-accent transition-colors flex items-center justify-center shrink-0">
                    <item.icon size={18} className="text-accent group-hover:text-white transition-colors" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-muted-foreground">{item.label}</span>
                    <span className="block font-medium text-primary group-hover:text-accent transition-colors break-words">{item.val}</span>
                    <span className="inline-flex items-center gap-1 text-accent text-xs">{item.hint} <ArrowRight size={12} aria-hidden="true" /></span>
                    {item.href === PHONE_TEL && <OpenStatus className="flex mt-1.5 text-primary" />}
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-10 p-6 bg-primary text-white/85 text-sm leading-relaxed">
              <span className="text-accent font-bold block mb-1 text-xs uppercase tracking-widest">Horario de atención</span>
              {HOURS.map((h) => (
                <span key={h} className="block">{h}</span>
              ))}
              <OpenStatus className="mt-3 text-white" />
            </div>
          </div>

          <ContactForm />
        </div>
        <LocationsMap />
        </div>
      </section>
  );
}

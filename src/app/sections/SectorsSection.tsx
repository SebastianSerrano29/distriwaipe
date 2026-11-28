import { ArrowRight, Boxes, Cpu, Factory, HardHat, Paintbrush, Wrench } from "lucide-react";
import Reveal from "../components/Reveal";
import { generalWhatsappLink } from "../whatsapp";
import Eyebrow from "./Eyebrow";

const SECTORS = [
  { icon: Wrench, title: "Talleres mecánicos", text: "Waipe tipo carpeta y varsol para limpiar motores, piezas y herramientas con grasa." },
  { icon: Paintbrush, title: "Pintura y ebanistería", text: "Thinner y xilol para diluir pinturas y lacas, y waipe blanco para acabados limpios." },
  { icon: Factory, title: "Industria y manufactura", text: "Waipe y Wypall-X70 para el mantenimiento de maquinaria y líneas de producción." },
  { icon: HardHat, title: "Construcción", text: "Waipe resistente para la obra y varsol para limpiar equipos y herramientas." },
  { icon: Cpu, title: "Electrónica y laboratorios", text: "Alcohol isopropílico para limpiar circuitos y desinfectar superficies." },
  { icon: Boxes, title: "Bodegas y transporte", text: "Cintas stretch para envolver y asegurar mercancía sobre estibas." },
];

export default function SectorsSection() {
  return (
    <section className="py-20 bg-background bg-texture">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <Eyebrow center>Ideal para su negocio</Eyebrow>
          <h2 className="font-display !font-black text-primary !text-4xl md:!text-5xl uppercase !leading-none">
            ¿Quién usa <span className="text-accent">nuestros productos?</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SECTORS.map((s) => (
            <Reveal key={s.title} className="h-full">
              <div className="group h-full flex gap-4 bg-card border border-border p-6 hover:border-accent hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300">
                <span className="w-12 h-12 shrink-0 rounded-full bg-accent/10 group-hover:bg-accent flex items-center justify-center transition-colors">
                  <s.icon size={22} className="text-accent group-hover:text-white transition-colors" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display !font-black uppercase text-primary !text-xl !leading-tight">{s.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mt-1">{s.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-center text-foreground/80">
          ¿Su negocio no aparece?{" "}
          <a
            href={generalWhatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-accent hover:underline"
          >
            Pregúntenos por WhatsApp <ArrowRight size={14} aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
}

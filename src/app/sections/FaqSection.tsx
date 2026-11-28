import { useState } from "react";
import { ChevronDown } from "lucide-react";
import WaveDivider from "../components/WaveDivider";
import Eyebrow from "./Eyebrow";

const faqs = [
  { question: "¿Cuál es el pedido mínimo?", answer: "El pedido mínimo es de tan solo 1 unidad de Waipe (o el producto que necesite). No manejamos cantidades mínimas altas, así que puede solicitar desde una unidad hasta grandes volúmenes según su necesidad." },
  { question: "¿Hacen entregas fuera de Cali?", answer: "Sí, realizamos domicilio a los alrededores de Cali. Contáctenos indicando su ubicación y le confirmamos cobertura y condiciones de entrega." },
  { question: "¿Cuánto tarda la entrega?", answer: "El tiempo de entrega depende de la cantidad solicitada. Pedidos pequeños (como 1 unidad) se entregan al día siguiente. Pedidos más grandes, como una tonelada, pueden tardar entre 1 y 8 días, dependiendo del volumen solicitado." },
  { question: "¿Manejan precios por mayor?", answer: "Sí, ofrecemos precios especiales para compras al por mayor. Contáctenos por WhatsApp o el formulario de cotización indicando las cantidades que necesita." },
];

export default function FaqSection({ asPage = false }: { asPage?: boolean }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const Title = asPage ? "h1" : "h2";

  // Fondo azul oscuro; en el inicio lleva ondas arriba y abajo, en su propia página solo abajo.
  return (
    <>
      {!asPage && <WaveDivider top="var(--background)" bottom="var(--primary)" />}
      <section id="preguntas" className={`${asPage ? "pt-16" : "pt-10"} pb-16 bg-primary`}>
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <Eyebrow center>Dudas frecuentes</Eyebrow>
            <Title className="font-display !font-black text-white !text-4xl md:!text-5xl uppercase !leading-none">
              Preguntas <span className="text-accent">frecuentes</span>
            </Title>
          </div>
          <div className="space-y-px bg-white/10 shadow-2xl shadow-black/20">
            {faqs.map((faq, index) => {
              const open = openFaq === index;
              return (
                <div key={faq.question} className="bg-card">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : index)}
                    aria-expanded={open}
                    aria-controls={`faq-${index}`}
                    className="w-full flex items-center justify-between gap-4 p-6 text-left"
                  >
                    <span className="font-display font-bold text-primary text-xl uppercase">{faq.question}</span>
                    <ChevronDown size={20} className={`text-accent shrink-0 transition-transform duration-300 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                  <div id={`faq-${index}`} hidden={!open} className="px-6 pb-6">
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <WaveDivider top="var(--primary)" bottom="var(--background)" />
    </>
  );
}

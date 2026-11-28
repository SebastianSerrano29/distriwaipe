import { Award, Clock, Shield, Truck } from "lucide-react";
import Reveal from "../components/Reveal";
import WaveDivider from "../components/WaveDivider";
import Eyebrow from "./Eyebrow";

const benefits = [
  { icon: Shield, title: "Calidad Garantizada", desc: "Todos nuestros productos cumplen estándares de calidad para uso industrial y comercial exigente." },
  { icon: Truck, title: "Distribución Directa", desc: "Realizamos servicio a domicilio totalmente gratuito en Cali y sus alrededores, para que reciba sus productos fácilmente." },
  { icon: Award, title: "Fabricación Propia", desc: "Fabricamos Waipe tipo carpeta y Waipe blanco, y comercializamos solventes con control total del proceso." },
  { icon: Clock, title: "Atención Rápida", desc: "Respondemos ágilmente a sus pedidos. Servicio personalizado para empresas y clientes particulares." },
];

export default function BenefitsSection() {
  return (
    <>
      <WaveDivider top="var(--secondary)" bottom="var(--primary)" />
      <section className="pt-10 pb-16 bg-primary">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <Eyebrow center>Por qué elegirnos</Eyebrow>
            <h2 className="font-display !font-black text-white !text-4xl md:!text-5xl uppercase !leading-none">
              Ventajas que<br />
              <span className="text-accent">marcan la diferencia</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10">
            {benefits.map((b) => (
              <Reveal key={b.title} className="bg-primary">
                <div className="h-full p-8 group hover:bg-white/5 transition-colors">
                  <div className="w-12 h-12 border border-accent/40 group-hover:bg-accent group-hover:border-accent transition-colors flex items-center justify-center mb-6">
                    <b.icon size={20} className="text-accent group-hover:text-white transition-colors" aria-hidden="true" />
                  </div>
                  <h3 className="font-display !font-bold text-white !text-xl uppercase mb-3">{b.title}</h3>
                  <p className="text-white/75 text-sm leading-relaxed">{b.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <WaveDivider top="var(--primary)" bottom="var(--background)" />
    </>
  );
}

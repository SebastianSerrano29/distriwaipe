import CountUp from "../components/CountUp";
import Reveal from "../components/Reveal";
import Eyebrow from "./Eyebrow";

export default function AboutSection({ asPage = false }: { asPage?: boolean }) {
  const Title = asPage ? "h1" : "h2";

  return (
      <section id="nosotros" className="py-20 bg-secondary">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <Eyebrow>Quiénes somos</Eyebrow>
            <Title className="font-display !font-black text-primary !text-4xl md:!text-5xl uppercase !leading-none mb-8">
              Microempresa colombiana <span className="text-accent">con visión</span> industrial
            </Title>
            <p className="text-foreground/75 leading-relaxed mb-5">
              Somos una microempresa colombiana dedicada a la fabricación y comercialización de
              productos industriales de limpieza. Nacimos el 26 de octubre de 2003 con el propósito de
              ofrecer soluciones confiables y de alta calidad para las necesidades de limpieza de
              nuestros clientes.
            </p>
            <p className="text-foreground/75 leading-relaxed mb-10">
              Atendemos a industrias, talleres, empresas de construcción, manufacturas y clientes del
              sector doméstico que necesitan productos confiables a precios justos, con el respaldo de
              quienes conocen el mercado colombiano.
            </p>
            <dl className="grid grid-cols-2 gap-4">
              {[
                { label: "Fabricación propia", val: "Waipe carpeta & blanco" },
                { label: "Comercialización", val: "Solventes & diluyentes" },
                { label: "Mercado objetivo", val: "Industria & hogar" },
                { label: "Cobertura", val: "Cali y alrededores" },
              ].map((item) => (
                <div key={item.label} className="border-l-2 border-accent pl-4">
                  <dt className="text-xs uppercase tracking-wider text-muted-foreground mb-1">{item.label}</dt>
                  <dd className="font-display font-bold text-primary text-lg uppercase leading-tight">{item.val}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal className="relative">
            <div className="aspect-[4/5] overflow-hidden bg-primary">
              <img
                src="/img/equipo.webp"
                alt="Equipo de trabajo en planta de fabricación"
                loading="lazy"
                className="w-full h-full object-cover opacity-70 mix-blend-luminosity"
              />
              <div className="absolute inset-0 bg-primary/40" />
            </div>
            <div className="absolute -bottom-5 -left-3 md:-left-5 bg-accent text-white p-5 w-36">
              <div className="font-display font-black text-4xl leading-none"><CountUp to={100} />%</div>
              <div className="text-xs uppercase tracking-wider mt-1">Fabricación nacional</div>
            </div>
          </Reveal>
        </div>
      </section>
  );
}

import { useState } from "react";
import {
  ArrowRight, Award, ChevronDown, ChevronRight, Clock, Factory, Mail, MapPin, Phone, Shield, Truck,
} from "lucide-react";
import { Link } from "react-router";
import { EMAIL, HOURS, OFFICE, PHONE_DISPLAY, PHONE_TEL, WAREHOUSE, yearsInBusiness } from "../data/company";
import { PRODUCT_GROUPS, productsFull, type ProductGroup } from "../data/productsFull";
import ContactForm from "./components/ContactForm";
import ProductActions from "./components/ProductActions";
import ProductPhoto from "./components/ProductPhoto";
import Reveal from "./components/Reveal";
import WhatsAppIcon from "./components/WhatsAppIcon";
import { usePageMeta } from "./seo";
import { generalWhatsappLink } from "./whatsapp";

const benefits = [
  { icon: Shield, title: "Calidad Garantizada", desc: "Todos nuestros productos cumplen estándares de calidad para uso industrial y comercial exigente." },
  { icon: Truck, title: "Distribución Directa", desc: "Realizamos servicio a domicilio totalmente gratuito en Cali y sus alrededores, para que reciba sus productos fácilmente." },
  { icon: Award, title: "Fabricación Propia", desc: "Fabricamos Waipe tipo carpeta y Waipe blanco, y comercializamos solventes con control total del proceso." },
  { icon: Clock, title: "Atención Rápida", desc: "Respondemos ágilmente a sus pedidos. Servicio personalizado para empresas y clientes particulares." },
];

const faqs = [
  { question: "¿Cuál es el pedido mínimo?", answer: "El pedido mínimo es de tan solo 1 unidad de Waipe (o el producto que necesite). No manejamos cantidades mínimas altas, así que puede solicitar desde una unidad hasta grandes volúmenes según su necesidad." },
  { question: "¿Hacen entregas fuera de Cali?", answer: "Sí, realizamos domicilio a los alrededores de Cali. Contáctenos indicando su ubicación y le confirmamos cobertura y condiciones de entrega." },
  { question: "¿Cuánto tarda la entrega?", answer: "El tiempo de entrega depende de la cantidad solicitada. Pedidos pequeños (como 1 unidad) se entregan al día siguiente. Pedidos más grandes, como una tonelada, pueden tardar entre 1 y 8 días, dependiendo del volumen solicitado." },
  { question: "¿Manejan precios por mayor?", answer: "Sí, ofrecemos precios especiales para compras al por mayor. Contáctenos por WhatsApp o el formulario de cotización indicando las cantidades que necesita." },
];

const TICKER = "WAIPE TIPO CARPETA · WAIPE BLANCO · WYPALL-X70 · THINNER · VARSOL · ALCOHOL ISOPROPÍLICO · XILOL · PRODUCTOS DE ASEO · CINTAS STRETCH ·";

function Eyebrow({ children, center = false }: { children: string; center?: boolean }) {
  return (
    <div className={`flex items-center gap-3 mb-4 ${center ? "justify-center" : ""}`}>
      <span className="h-px w-8 bg-accent" />
      <span className="text-accent text-xs font-bold tracking-[0.25em] uppercase">{children}</span>
      {center && <span className="h-px w-8 bg-accent" />}
    </div>
  );
}

export default function App() {
  usePageMeta({
    title: "Distriwaipe - Fabricación de Waipe y Solventes Industriales en Cali",
    description: "Fabricamos y distribuimos waipe tipo carpeta, waipe blanco, Wypall-X70, Thinner, Varsol, Xilol y productos de aseo en Cali, Colombia. Domicilio gratis en Cali.",
    path: "/",
  });

  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [group, setGroup] = useState<ProductGroup | "Todos">("Todos");
  const visible = productsFull.filter((p) => group === "Todos" || p.group === group);
  const years = yearsInBusiness();

  const highlights = [
    { icon: Truck, title: "Domicilio gratis", text: "En Cali y alrededores" },
    { icon: Award, title: `${years} años`, text: "De experiencia, desde 2003" },
    { icon: Factory, title: "Fabricantes", text: "De waipe carpeta y blanco" },
    { icon: Clock, title: "24 horas", text: "Hábiles para responderle" },
  ];

  return (
    <main>
      {/* ── PORTADA ── */}
      <section id="inicio" className="relative bg-primary pt-16 overflow-hidden [--bar:5.5rem]">
        <div className="lg:absolute lg:top-16 lg:bottom-[var(--bar)] lg:right-0 lg:w-[62%]">
          <picture>
            <source media="(min-width: 1024px)" srcSet="/img/portada.webp" />
            <img
              src="/img/portada-movil.webp"
              alt="Waipe, paños y productos de limpieza industrial en bodega"
              // @ts-expect-error React 18 espera el atributo en minúsculas
              fetchpriority="high"
              className="w-full aspect-[960/415] object-cover lg:h-full lg:aspect-auto lg:object-[30%_center]"
            />
          </picture>
          <div className="hidden lg:block absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-primary to-transparent" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 pt-8 pb-10 lg:py-16">
          <div className="max-w-xl">
            <Eyebrow>Fabricantes en Cali, Colombia</Eyebrow>
            <h1 className="font-display !font-black text-white !leading-[0.95] uppercase mb-5 !text-5xl md:!text-7xl">
              <span className="block">Limpieza</span>{" "}
              <span className="block text-accent">industrial</span>{" "}
              <span className="block">de alto rendimiento</span>
            </h1>
            <p className="text-white/85 text-base md:text-lg leading-relaxed mb-8 max-w-md">
              Waipe de fabricación propia, solventes, diluyentes y productos de aseo. Pida desde una
              unidad, al detal o al por mayor.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={generalWhatsappLink} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp !px-7 !py-4 whitespace-nowrap">
                <WhatsAppIcon size={18} /> Cotizar por WhatsApp
              </a>
              <Link to="/#productos" className="btn btn-accent !px-7 !py-4 whitespace-nowrap">
                Ver productos <ChevronRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/15 bg-primary lg:h-[var(--bar)] lg:flex lg:items-center">
          <ul className="w-full max-w-6xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-5 py-5">
            {highlights.map((h) => (
              <li key={h.title} className="flex items-center gap-3">
                <h.icon size={28} strokeWidth={1.5} className="text-accent shrink-0" aria-hidden="true" />
                <span>
                  <span className="block font-display font-black uppercase text-white text-xl leading-none">{h.title}</span>
                  <span className="block text-white/75 text-xs mt-1">{h.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CINTA ── */}
      <div className="bg-accent overflow-hidden py-3" aria-hidden="true">
        <div className="flex animate-marquee whitespace-nowrap will-change-transform">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i} className="font-display font-bold text-white text-sm tracking-[0.2em] uppercase px-3 inline-block">
              {TICKER}
            </span>
          ))}
        </div>
      </div>

      {/* ── PRODUCTOS ── */}
      <section id="productos" className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
            <div>
              <Eyebrow>Catálogo</Eyebrow>
              <h2 className="font-display !font-black text-primary !text-4xl md:!text-5xl uppercase !leading-none">
                Nuestros productos
              </h2>
            </div>
            <p className="text-muted-foreground max-w-sm text-sm leading-relaxed md:text-right">
              Agregue varios productos a <strong>Mi cotización</strong> y envíelos en un solo mensaje.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Filtrar productos">
            {(["Todos", ...PRODUCT_GROUPS] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                aria-pressed={group === g}
                className={`px-4 py-2 !text-sm !font-semibold border transition-colors ${
                  group === g
                    ? "bg-primary border-primary text-white"
                    : "bg-card border-border text-primary hover:border-primary"
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((product) => (
              <Reveal key={product.id} className="h-full">
                <article className="group h-full bg-card flex flex-col border border-border hover:border-accent hover:shadow-xl transition-all duration-300">
                  <Link
                    to={`/productos#${product.slug}`}
                    className="relative block aspect-[4/3] overflow-hidden border-b border-border"
                    aria-label={`Ver detalles de ${product.name}`}
                  >
                    <ProductPhoto product={product} />
                    {product.badge && (
                      <span className="absolute top-3 right-3 bg-accent text-white text-[11px] font-black px-2.5 py-1 tracking-[0.15em] uppercase">
                        {product.badge}
                      </span>
                    )}
                  </Link>
                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-muted-foreground text-xs uppercase tracking-[0.18em]">{product.category}</span>
                    <h3 className="font-display !font-black text-primary !text-3xl uppercase mt-1 mb-2">{product.name}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{product.shortDescription}</p>
                    {product.presentations.length > 0 && (
                      <ul className="flex flex-wrap gap-1.5 mt-4" aria-label="Presentaciones">
                        {product.presentations.map((p) => (
                          <li key={p} className="bg-secondary text-primary text-xs px-2 py-1">{p}</li>
                        ))}
                      </ul>
                    )}
                    <div className="mt-auto pt-5">
                      <ProductActions product={product} />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/productos" className="btn btn-outline !px-8 !py-4">
              Ver catálogo completo
            </Link>
          </div>
        </div>
      </section>

      {/* ── NOSOTROS ── */}
      <section id="nosotros" className="py-20 bg-secondary">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
            <Eyebrow>Quiénes somos</Eyebrow>
            <h2 className="font-display !font-black text-primary !text-4xl md:!text-5xl uppercase !leading-none mb-8">
              Microempresa colombiana <span className="text-accent">con visión</span> industrial
            </h2>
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
                { label: "Comercialización", val: "Solventes & aseo" },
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
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-3 md:-left-5 bg-accent text-white p-5 w-36">
              <div className="font-display font-black text-4xl leading-none">100%</div>
              <div className="text-xs uppercase tracking-wider mt-1">Fabricación nacional</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── VENTAJAS ── */}
      <section className="py-20 bg-primary">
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

      {/* ── PREGUNTAS ── */}
      <section id="preguntas" className="py-20 bg-background">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <Eyebrow center>Dudas frecuentes</Eyebrow>
            <h2 className="font-display !font-black text-primary !text-4xl md:!text-5xl uppercase !leading-none">
              Preguntas <span className="text-accent">frecuentes</span>
            </h2>
          </div>
          <div className="space-y-px bg-border">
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

      {/* ── LLAMADO A LA ACCIÓN ── */}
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

      {/* ── CONTACTO ── */}
      <section id="contacto" className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
          <div>
            <Eyebrow>Contacto</Eyebrow>
            <h2 className="font-display !font-black text-primary !text-4xl md:!text-5xl uppercase !leading-none mb-6">
              Solicite su cotización
            </h2>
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
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-10 p-6 bg-primary text-white/85 text-sm leading-relaxed">
              <span className="text-accent font-bold block mb-1 text-xs uppercase tracking-widest">Horario de atención</span>
              {HOURS.map((h) => (
                <span key={h} className="block">{h}</span>
              ))}
            </div>
          </div>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}

import { useState } from "react";
import { Award, ChevronRight, Clock, Factory, Truck } from "lucide-react";
import { Link } from "react-router";
import { yearsInBusiness } from "../data/company";
import { PRODUCT_GROUPS, productsFull, type ProductGroup } from "../data/productsFull";
import ProductActions from "./components/ProductActions";
import ProductPhoto from "./components/ProductPhoto";
import Reveal from "./components/Reveal";
import WhatsAppIcon from "./components/WhatsAppIcon";
import AboutSection from "./sections/AboutSection";
import BenefitsSection from "./sections/BenefitsSection";
import ContactSection from "./sections/ContactSection";
import Eyebrow from "./sections/Eyebrow";
import FaqSection from "./sections/FaqSection";
import SectorsSection from "./sections/SectorsSection";
import CountUp from "./components/CountUp";
import { usePageMeta } from "./seo";
import { PAGES } from "../data/pages";
import { generalWhatsappLink } from "./whatsapp";

const MOBILE_PRODUCTS = 3;

const TICKER ="WAIPE TIPO CARPETA · WAIPE BLANCO · WYPALL-X70 · THINNER · VARSOL · ALCOHOL ISOPROPÍLICO · XILOL · CINTAS STRETCH ·";

export default function App() {
  usePageMeta(PAGES.home);

  const [group, setGroup] = useState<ProductGroup | "Todos">("Todos");
  const visible = productsFull.filter((p) => group === "Todos" || p.group === group);
  const years = yearsInBusiness();

  const highlights = [
    { icon: Truck, key: "domicilio", title: <>Domicilio gratis</>, text: "En Cali y alrededores" },
    { icon: Award, key: "anos", title: <><CountUp to={years} /> años</>, text: "De experiencia, desde 2003" },
    { icon: Factory, key: "fabricantes", title: <>Fabricantes</>, text: "De waipe carpeta y blanco" },
    { icon: Clock, key: "horas", title: <><CountUp to={24} /> horas</>, text: "Hábiles para responderle" },
  ];

  return (
    <main>
      {/* ── PORTADA ── */}
      <section id="inicio" className="relative bg-primary pt-16 overflow-hidden [--bar:5.5rem]">
        <div className="relative lg:absolute lg:top-16 lg:bottom-[var(--bar)] lg:right-0 lg:w-[62%]">
          <picture>
            <source media="(min-width: 1024px)" srcSet="/img/portada.webp" />
            <img
              src="/img/portada-movil.webp"
              alt="Waipe, paños y solventes en bodega"
              // @ts-expect-error React 18 espera el atributo en minúsculas
              fetchpriority="high"
              className="block w-full aspect-square sm:aspect-[16/9] max-h-[68svh] object-cover object-[50%_45%] lg:h-full lg:max-h-none lg:aspect-auto lg:object-[55%_center]"
            />
          </picture>
          {/* Celular: la foto se funde con el azul en vez de cortarse en seco */}
          <div className="lg:hidden absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-primary" />
          <div className="hidden lg:block absolute inset-y-0 left-0 w-2/5 bg-gradient-to-r from-primary to-transparent" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 -mt-6 pb-10 lg:mt-0 lg:py-16">
          <div className="max-w-xl">
            <Eyebrow>Fabricantes en Cali</Eyebrow>
            <h1 className="font-display !font-black text-white !leading-[0.95] uppercase mb-5 !text-5xl md:!text-7xl">
              <span className="block">Limpieza</span>{" "}
              <span className="block text-accent">industrial</span>{" "}
              <span className="block">de alto rendimiento</span>
            </h1>
            <p className="text-white/85 text-base md:text-lg leading-relaxed mb-8 max-w-md">
              Waipe de fabricación propia, solventes y diluyentes. Pida desde una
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
              <li key={h.key} className="flex items-center gap-3">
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
      <section id="productos" className="py-20 bg-background bg-texture">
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
            {visible.map((product, index) => (
              // En celular solo se muestran los 3 primeros; el resto está en el catálogo.
              <Reveal key={product.id} className={`h-full ${index >= MOBILE_PRODUCTS ? "hidden md:block" : ""}`}>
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

          <div className="mt-8 md:mt-10 text-center">
            <Link to="/productos" className="md:hidden btn btn-accent w-full !py-4">
              Ver los {productsFull.length} productos <ChevronRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/productos" className="hidden md:inline-flex btn btn-outline !px-8 !py-4">
              Ver catálogo completo
            </Link>
          </div>
        </div>
      </section>

      <AboutSection />
      <BenefitsSection />
      <SectorsSection />
      <FaqSection />
      <ContactSection />
    </main>
  );
}

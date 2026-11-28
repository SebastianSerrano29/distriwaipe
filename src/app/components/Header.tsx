import { useState } from "react";
import { ClipboardList, Menu, X } from "lucide-react";
import { Link } from "react-router";
import { useQuote } from "../quote";

export const NAV_LINKS = [
  { label: "Inicio", to: "/#inicio" },
  { label: "Productos", to: "/productos" },
  { label: "Nosotros", to: "/#nosotros" },
  { label: "Preguntas", to: "/#preguntas" },
  { label: "Contacto", to: "/#contacto" },
];

export function Logo() {
  return (
    <Link to="/#inicio" className="flex items-center gap-3" aria-label="Distriwaipe, ir al inicio">
      <span className="w-9 h-9 bg-accent flex items-center justify-center font-display font-black text-white text-lg">
        D
      </span>
      <span className="leading-none">
        <span className="block font-display font-black text-white text-xl tracking-[0.2em] uppercase">
          Distriwaipe
        </span>
        <span className="block text-white/70 text-[11px] tracking-[0.18em] uppercase">
          Fabricación de waipe
        </span>
      </span>
    </Link>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lines, setOpen } = useQuote();
  const close = () => setMobileOpen(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-6xl mx-auto px-5 md:px-6 flex items-center justify-between h-16">
        <Logo />

        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="text-white/80 hover:text-white text-[13px] font-medium tracking-[0.12em] uppercase transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="hidden md:inline-flex btn btn-accent !py-2.5"
          >
            <ClipboardList size={16} aria-hidden="true" />
            Mi cotización
            {lines.length > 0 && (
              <span className="min-w-5 h-5 px-1 rounded-full bg-white text-primary text-[11px] leading-5 text-center">
                {lines.length}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white p-2"
            aria-label="Menú"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav className="lg:hidden bg-primary border-t border-white/10 px-6 py-3 flex flex-col">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              onClick={close}
              className="py-3 text-white/90 text-sm tracking-widest uppercase border-b border-white/10"
            >
              {link.label}
            </Link>
          ))}
          <Link to="/#contacto" onClick={close} className="btn btn-accent mt-4 mb-2">
            Cotizar ahora
          </Link>
        </nav>
      )}
    </header>
  );
}

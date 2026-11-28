import { useState } from "react";
import { ClipboardList, Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router";
import { useQuote } from "../quote";

export const NAV_LINKS = [
  { label: "Inicio", to: "/" },
  { label: "Productos", to: "/productos" },
  { label: "Nosotros", to: "/nosotros" },
  { label: "Preguntas", to: "/preguntas" },
  { label: "Contacto", to: "/contacto" },
];

export function Logo({ className = "h-12" }: { className?: string }) {
  return (
    <Link to="/" className="inline-block shrink-0">
      <img
        src="/img/logo.png"
        alt="Distriwaipe, fabricación de waipe: ir al inicio"
        width={409}
        height={103}
        className={`${className} w-auto`}
      />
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
            <NavLink
              key={link.label}
              to={link.to}
              end
              className={({ isActive }) =>
                `py-1 border-b-2 text-[13px] font-medium tracking-[0.12em] uppercase transition-colors ${
                  isActive ? "text-white border-accent" : "text-white/80 border-transparent hover:text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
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
            <NavLink
              key={link.label}
              to={link.to}
              end
              onClick={close}
              className={({ isActive }) =>
                `py-3 text-sm tracking-widest uppercase border-b border-white/10 ${
                  isActive ? "text-accent font-bold" : "text-white/90"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/contacto" onClick={close} className="btn btn-accent mt-4 mb-2">
            Cotizar ahora
          </Link>
        </nav>
      )}
    </header>
  );
}

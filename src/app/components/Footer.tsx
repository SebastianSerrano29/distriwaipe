import { Link } from "react-router";
import { EMAIL, HOURS, OFFICE, PHONE_DISPLAY, PHONE_TEL, WAREHOUSE } from "../../data/company";
import { Logo, NAV_LINKS } from "./Header";
import OpenStatus from "./OpenStatus";
import WaveDivider from "./WaveDivider";

export default function Footer() {
  return (
    <>
    <WaveDivider top="var(--background)" bottom="var(--primary)" />
    <footer className="bg-primary pt-8 pb-24 md:pb-10 text-white/75 text-sm">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Logo className="h-16" />
            <p className="mt-4 max-w-xs leading-relaxed">
              Waipe tipo carpeta, waipe blanco y solventes en Cali, Colombia.
            </p>
          </div>

          <nav aria-label="Secciones" className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <Link key={link.label} to={link.to} className="hover:text-white">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="space-y-2">
            <a href={PHONE_TEL} className="block hover:text-white">Tel. {PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`} className="block hover:text-white break-all">{EMAIL}</a>
            {[WAREHOUSE, OFFICE].map((place) => (
              <a key={place.label} href={place.url} target="_blank" rel="noopener noreferrer" className="block hover:text-white">
                {place.label}: {place.text}
              </a>
            ))}
            {HOURS.map((h) => (
              <p key={h}>{h}</p>
            ))}
            <OpenStatus className="text-white" />
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-white/60">
          <p>© {new Date().getFullYear()} Distriwaipe. Todos los derechos reservados.</p>
          <Link to="/privacidad" className="hover:text-white underline">Política de tratamiento de datos</Link>
        </div>
      </div>
    </footer>
    </>
  );
}

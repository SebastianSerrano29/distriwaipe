import { ClipboardList, Phone } from "lucide-react";
import { PHONE_TEL } from "../../data/company";
import { useQuote } from "../quote";
import { useOpenStatus } from "./OpenStatus";
import { generalWhatsappLink } from "../whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

// Barra fija en celular: llamar, WhatsApp y la lista de cotización siempre a la mano.
export default function MobileBar() {
  const { lines, setOpen } = useQuote();
  const { open } = useOpenStatus();

  return (
    <nav
      aria-label="Contacto rápido"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-3 bg-primary text-white border-t border-white/15 pb-[env(safe-area-inset-bottom)]"
    >
      <a href={PHONE_TEL} className="flex flex-col items-center gap-1 py-2.5 text-xs font-semibold">
        <span className="relative">
          <Phone size={20} aria-hidden="true" />
          <span
            aria-hidden="true"
            className={`absolute -top-0.5 -right-1.5 w-2.5 h-2.5 rounded-full ring-2 ring-primary ${open ? "bg-[#22c55e]" : "bg-[#9ca3af]"}`}
          />
        </span>
        Llamar
        <span className="sr-only">{open ? "(abierto ahora)" : "(cerrado ahora)"}</span>
      </a>
      <a
        href={generalWhatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-col items-center gap-1 py-2.5 text-xs font-semibold bg-[#128c4b]"
      >
        <WhatsAppIcon size={20} />
        WhatsApp
      </a>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative flex flex-col items-center gap-1 py-2.5 !text-xs !font-semibold"
      >
        <ClipboardList size={20} aria-hidden="true" />
        Mi cotización
        {lines.length > 0 && (
          <span className="absolute top-1 left-1/2 ml-2 min-w-5 h-5 px-1 rounded-full bg-accent text-[11px] leading-5 text-center">
            {lines.length}
          </span>
        )}
      </button>
    </nav>
  );
}

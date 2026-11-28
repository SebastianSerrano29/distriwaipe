import { ClipboardList, Phone } from "lucide-react";
import { PHONE_TEL } from "../../data/company";
import { useQuote } from "../quote";
import { generalWhatsappLink } from "../whatsapp";
import { useOpenStatus } from "./OpenStatus";
import WhatsAppIcon from "./WhatsAppIcon";

// Barra fija en celular: WhatsApp como botón principal, y a los lados llamar y la lista de cotización.
export default function MobileBar() {
  const { lines, setOpen } = useQuote();
  const { open } = useOpenStatus();

  const side =
    "relative flex flex-col items-center justify-center gap-0.5 w-16 h-14 rounded-2xl bg-secondary text-primary active:scale-95 transition-transform";

  return (
    <nav
      aria-label="Contacto rápido"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-border shadow-[0_-6px_24px_rgba(28,43,74,0.12)] px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
    >
      <div className="flex items-center gap-2">
        <a href={PHONE_TEL} className={side}>
          <span className="relative">
            <Phone size={20} aria-hidden="true" />
            <span
              aria-hidden="true"
              className={`absolute -top-1 -right-1.5 w-2.5 h-2.5 rounded-full ring-2 ring-secondary ${open ? "bg-[#22c55e]" : "bg-[#9ca3af]"}`}
            />
          </span>
          <span className="text-[11px] font-semibold">Llamar</span>
          <span className="sr-only">{open ? "(abierto ahora)" : "(cerrado ahora)"}</span>
        </a>

        <a
          href={generalWhatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-14 rounded-2xl bg-[#128c4b] text-white flex items-center justify-center gap-2 whitespace-nowrap font-bold text-sm shadow-lg shadow-[#128c4b]/30 active:scale-[0.98] transition-transform"
        >
          <WhatsAppIcon size={22} />
          <span>
            <span className="hidden min-[370px]:inline">Escribir por </span>WhatsApp
          </span>
        </a>

        <button type="button" onClick={() => setOpen(true)} className={side}>
          <ClipboardList size={20} aria-hidden="true" />
          <span className="!text-[11px] !font-semibold !leading-tight">Cotización</span>
          {lines.length > 0 && (
            <span className="absolute -top-1.5 -right-1 min-w-5 h-5 px-1 rounded-full bg-accent text-white text-[11px] font-bold leading-5 text-center">
              {lines.length}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}

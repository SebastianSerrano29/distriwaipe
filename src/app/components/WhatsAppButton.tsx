import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { generalWhatsappLink } from "../whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

const BUBBLE_KEY = "distriwaipe-globo-whatsapp";

// Botón flotante solo en computador; en celular está la barra inferior (MobileBar).
// A los pocos segundos muestra un globito una sola vez por visita.
export default function WhatsAppButton() {
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(BUBBLE_KEY) === "1";
    } catch {
      // Sin almacenamiento: se muestra igual.
    }
    if (seen) return;
    const timer = setTimeout(() => setBubble(true), 8000);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = () => {
    setBubble(false);
    try {
      sessionStorage.setItem(BUBBLE_KEY, "1");
    } catch {
      // Sin almacenamiento: solo se cierra en esta página.
    }
  };

  return (
    <div className="hidden md:block fixed bottom-6 right-6 z-40">
      {bubble && (
        <div className="wa-bubble absolute bottom-[76px] right-0 w-64 bg-white text-primary border border-border shadow-xl rounded-2xl rounded-br-sm p-4 pr-10">
          <button
            type="button"
            onClick={dismiss}
            aria-label="Cerrar mensaje"
            className="absolute top-2 right-2 p-1.5 text-muted-foreground hover:text-primary"
          >
            <X size={16} />
          </button>
          <p className="font-display font-black uppercase text-lg leading-tight">¿Le ayudamos a cotizar?</p>
          <a
            href={generalWhatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={dismiss}
            className="mt-1 inline-block text-sm font-semibold text-[#128c4b] hover:underline"
          >
            Escríbanos por WhatsApp →
          </a>
        </div>
      )}
      <a
        href={generalWhatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        onClick={dismiss}
        aria-label="Escríbenos por WhatsApp"
        className="wa-float relative flex w-[60px] h-[60px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
      >
        <WhatsAppIcon size={34} />
      </a>
    </div>
  );
}

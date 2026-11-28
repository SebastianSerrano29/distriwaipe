import { generalWhatsappLink } from "../whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

// Botón flotante solo en computador; en celular está la barra inferior (MobileBar).
export default function WhatsAppButton() {
  return (
    <a
      href={generalWhatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="wa-float hidden md:flex fixed bottom-6 right-6 z-40 w-[60px] h-[60px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110"
    >
      <WhatsAppIcon size={34} />
    </a>
  );
}

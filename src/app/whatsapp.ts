// Número de WhatsApp de Distriwaipe (Colombia +57). Cámbielo solo aquí.
export const WHATSAPP_NUMBER = "573148961094";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function productWhatsappLink(productName: string) {
  return whatsappLink(
    `¡Hola! Me interesa el producto *${productName}*. ¿Me pueden dar precio y disponibilidad?`
  );
}

export const generalWhatsappLink = whatsappLink(
  "¡Hola! Quiero más información sobre sus productos."
);

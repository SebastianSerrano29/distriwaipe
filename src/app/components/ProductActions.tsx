import { Check, Plus } from "lucide-react";
import type { Product } from "../../data/productsFull";
import { useQuote } from "../quote";
import { productWhatsappLink } from "../whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

export default function ProductActions({ product }: { product: Product }) {
  const { has, add, setOpen } = useQuote();
  const added = has(product.id);

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => (added ? setOpen(true) : add(product.id))}
        className={`btn flex-1 ${added ? "btn-primary" : "btn-accent"}`}
        aria-label={added ? `Ver mi cotización (${product.name} agregado)` : `Agregar ${product.name} a mi cotización`}
      >
        {added ? <Check size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
        {added ? "Agregado" : "Cotizar"}
      </button>
      <a
        href={productWhatsappLink(product.name)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-whatsapp flex-1"
        aria-label={`Pedir ${product.name} por WhatsApp`}
      >
        <WhatsAppIcon size={16} /> WhatsApp
      </a>
    </div>
  );
}

import { useEffect, useRef } from "react";
import { Minus, Plus, Trash2, X } from "lucide-react";
import { Link } from "react-router";
import { formatLines, useQuote } from "../quote";
import { whatsappLink } from "../whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

export default function QuotePanel() {
  const { lines, open, setOpen, update, remove, clear } = useQuote();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus();
    };
  }, [open, setOpen]);

  if (!open) return null;

  const message = `¡Hola! Quiero cotizar estos productos:\n\n${formatLines(lines)}`;

  return (
    <div className="fixed inset-0 z-[60]" role="dialog" aria-modal="true" aria-labelledby="quote-title">
      <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-card flex flex-col shadow-2xl">
        <div className="flex items-center justify-between bg-primary text-white px-5 h-16">
          <h2 id="quote-title" className="font-display !font-black uppercase !text-2xl tracking-wide">
            Mi cotización
          </h2>
          <button ref={closeRef} type="button" onClick={() => setOpen(false)} aria-label="Cerrar" className="p-2">
            <X size={22} />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-5 px-8 text-center">
            <p className="text-muted-foreground">
              Su lista está vacía. Agregue productos y envíe todo en un solo mensaje.
            </p>
            <Link to="/productos" onClick={() => setOpen(false)} className="btn btn-accent">
              Ver productos
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto divide-y divide-border">
              {lines.map((line) => (
                <li key={line.id} className="flex gap-4 p-5">
                  <div className="w-16 h-16 shrink-0 bg-white border border-border flex items-center justify-center overflow-hidden">
                    {line.product.image ? (
                      <img src={line.product.image} alt="" className="max-w-full max-h-full object-contain" />
                    ) : (
                      <span className="font-display font-black text-2xl text-primary/40">
                        {line.product.name.charAt(0)}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-display font-black uppercase text-lg text-primary leading-tight">
                        {line.product.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => remove(line.id)}
                        aria-label={`Quitar ${line.product.name}`}
                        className="p-1 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>

                    {line.product.presentations.length > 0 && (
                      <select
                        value={line.presentation}
                        onChange={(e) => update(line.id, { presentation: e.target.value })}
                        aria-label={`Presentación de ${line.product.name}`}
                        className="mt-2 w-full border border-border bg-white px-2 py-1.5 text-sm"
                      >
                        {line.product.presentations.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    )}

                    <div className="mt-2 inline-flex items-center border border-border">
                      <button
                        type="button"
                        onClick={() => update(line.id, { qty: Math.max(1, line.qty - 1) })}
                        aria-label="Menos cantidad"
                        className="p-2"
                      >
                        <Minus size={14} />
                      </button>
                      <input
                        type="number"
                        min={1}
                        value={line.qty}
                        onChange={(e) =>
                          update(line.id, { qty: Math.max(1, Math.floor(Number(e.target.value)) || 1) })
                        }
                        aria-label={`Cantidad de ${line.product.name}`}
                        className="w-16 text-center !text-sm bg-white py-1.5"
                      />
                      <button
                        type="button"
                        onClick={() => update(line.id, { qty: line.qty + 1 })}
                        aria-label="Más cantidad"
                        className="p-2"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-border p-5 space-y-3">
              <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp w-full">
                <WhatsAppIcon size={18} /> Enviar por WhatsApp
              </a>
              <Link to="/#contacto" onClick={() => setOpen(false)} className="btn btn-outline w-full">
                Completar con mis datos
              </Link>
              <button type="button" onClick={clear} className="w-full !text-sm text-muted-foreground underline">
                Vaciar lista
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

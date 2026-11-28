import { useState, type FormEvent } from "react";
import { ArrowRight, X } from "lucide-react";
import { Link } from "react-router";
import { formatLines, useQuote } from "../quote";
import { whatsappLink } from "../whatsapp";
import WhatsAppIcon from "./WhatsAppIcon";

const FIELDS = [
  { key: "nombre", label: "Nombre completo *", placeholder: "Su nombre", type: "text", autoComplete: "name", required: true },
  { key: "empresa", label: "Empresa (opcional)", placeholder: "Nombre de su empresa", type: "text", autoComplete: "organization", required: false },
  { key: "telefono", label: "Teléfono *", placeholder: "300 000 0000", type: "tel", autoComplete: "tel", required: true },
] as const;

const EMPTY = { nombre: "", empresa: "", telefono: "", mensaje: "" };

const inputClass =
  "w-full bg-white border border-border px-4 py-3 !text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 transition-colors";

export default function ContactForm() {
  const { lines, remove } = useQuote();
  const [data, setData] = useState(EMPTY);
  // Enlace del mensaje ya preparado. No sabemos si el cliente lo envió en WhatsApp.
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const change = (key: keyof typeof EMPTY, value: string) => {
    setData((d) => ({ ...d, [key]: value }));
    setPreparedUrl(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const parts = [
      "*Nueva solicitud de cotización*",
      "",
      `*Nombre:* ${data.nombre}`,
      `*Empresa:* ${data.empresa || "No especificada"}`,
      `*Teléfono:* ${data.telefono}`,
    ];
    if (lines.length) parts.push("*Productos:*", formatLines(lines));
    if (data.mensaje) parts.push("*Mensaje:*", data.mensaje);

    const url = whatsappLink(parts.join("\n"));
    setPreparedUrl(url);
    window.open(url, "_blank", "noopener");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {FIELDS.map((field) => (
        <div key={field.key}>
          <label htmlFor={`contacto-${field.key}`} className="block !text-sm !font-semibold text-primary mb-1.5">
            {field.label}
          </label>
          <input
            id={`contacto-${field.key}`}
            name={field.key}
            type={field.type}
            autoComplete={field.autoComplete}
            required={field.required}
            value={data[field.key]}
            onChange={(e) => change(field.key, e.target.value)}
            placeholder={field.placeholder}
            className={inputClass}
          />
        </div>
      ))}

      {lines.length > 0 && (
        <div>
          <p className="text-sm font-semibold text-primary mb-1.5">Productos de su cotización</p>
          <ul className="flex flex-wrap gap-2">
            {lines.map((l) => (
              <li key={l.id} className="inline-flex items-center gap-1.5 bg-primary text-white text-sm pl-3 pr-1.5 py-1">
                {l.qty} × {l.product.name}
                <button type="button" onClick={() => remove(l.id)} aria-label={`Quitar ${l.product.name}`} className="p-0.5">
                  <X size={14} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <label htmlFor="contacto-mensaje" className="block !text-sm !font-semibold text-primary mb-1.5">
          {lines.length ? "Mensaje (opcional)" : "Mensaje / Productos de interés *"}
        </label>
        <textarea
          id="contacto-mensaje"
          name="mensaje"
          required={lines.length === 0}
          value={data.mensaje}
          onChange={(e) => change("mensaje", e.target.value)}
          placeholder="Indique los productos que necesita y las cantidades aproximadas..."
          rows={4}
          className={`${inputClass} resize-y`}
        />
      </div>

      <button type="submit" className="btn btn-primary w-full !py-4">
        Continuar en WhatsApp <ArrowRight size={16} aria-hidden="true" />
      </button>

      <div aria-live="polite">
        {preparedUrl && (
          <div className="border-2 border-[#128c4b] bg-white p-4 space-y-3">
            <p className="text-sm text-foreground">
              <strong>Falta un paso:</strong> pulse <strong>Enviar</strong> dentro de WhatsApp para que
              recibamos su solicitud.
            </p>
            <a href={preparedUrl} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp w-full">
              <WhatsAppIcon size={16} /> ¿No se abrió? Abrir WhatsApp
            </a>
          </div>
        )}
      </div>

      <p className="text-muted-foreground text-xs">
        Al recibir su mensaje, le respondemos en menos de 24 horas hábiles. Usamos sus datos solo
        para atender su solicitud (
        <Link to="/privacidad" className="underline hover:text-accent">política de datos</Link>).
      </p>
    </form>
  );
}

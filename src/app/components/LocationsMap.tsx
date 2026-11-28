import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { OFFICE, WAREHOUSE } from "../../data/company";

const PLACES = [WAREHOUSE, OFFICE];

// Mapa de Google con pestañas para la bodega y la oficina.
export default function LocationsMap() {
  const [index, setIndex] = useState(0);
  const place = PLACES[index];

  return (
    <div className="mt-16">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
        <h3 className="font-display !font-black uppercase text-primary !text-3xl !leading-none">Cómo llegar</h3>
        <div role="tablist" aria-label="Elegir sede" className="flex gap-2">
          {PLACES.map((p, i) => (
            <button
              key={p.label}
              type="button"
              role="tab"
              aria-selected={i === index}
              onClick={() => setIndex(i)}
              className={`px-4 py-2 !text-sm !font-semibold border transition-colors ${
                i === index ? "bg-primary border-primary text-white" : "bg-card border-border text-primary hover:border-primary"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative h-72 md:h-96 border border-border bg-secondary overflow-hidden">
        <iframe
          key={place.label}
          title={`Mapa de la ${place.label.toLowerCase()}: ${place.text}`}
          src={place.embed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-0"
        />
      </div>

      <p className="mt-3 text-sm text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1">
        <span>
          <strong className="text-primary">{place.label}:</strong> {place.text}
        </span>
        <a
          href={place.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-accent font-semibold hover:underline"
        >
          Abrir en Google Maps <ArrowRight size={14} aria-hidden="true" />
        </a>
      </p>
    </div>
  );
}

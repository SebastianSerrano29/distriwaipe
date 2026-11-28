import { SprayCan } from "lucide-react";
import type { Product } from "../../data/productsFull";

// Foto completa sobre fondo blanco (sin recortes). Sin foto, muestra un recuadro ilustrado.
export default function ProductPhoto({ product, eager = false }: { product: Product; eager?: boolean }) {
  if (!product.image) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-secondary text-primary">
        <SprayCan size={64} strokeWidth={1.25} aria-hidden="true" />
        <span className="font-display font-black uppercase text-2xl">Productos de aseo</span>
      </div>
    );
  }

  return (
    <img
      src={product.image}
      alt={product.name}
      loading={eager ? "eager" : "lazy"}
      className="w-full h-full object-contain p-3 bg-white transition-transform duration-500 group-hover:scale-105"
    />
  );
}

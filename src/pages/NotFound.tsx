import { Link } from "react-router";
import { usePageMeta } from "../app/seo";

export default function NotFound() {
  usePageMeta({
    title: "Página no encontrada | Distriwaipe",
    description: "La página que busca no existe.",
    path: "/",
    noindex: true,
  });

  return (
    <main className="pt-16">
      <section className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6 py-20">
        <span className="font-display font-black text-accent text-8xl leading-none">404</span>
        <h1 className="font-display !font-black uppercase text-primary !text-4xl mt-4 mb-3">
          No encontramos esa página
        </h1>
        <p className="text-muted-foreground mb-8">Puede que la dirección esté mal escrita.</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <Link to="/" className="btn btn-primary">Ir al inicio</Link>
          <Link to="/productos" className="btn btn-accent">Ver productos</Link>
        </div>
      </section>
    </main>
  );
}

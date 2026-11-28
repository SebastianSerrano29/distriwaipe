import { productsFull } from "../data/productsFull";
import ProductActions from "../app/components/ProductActions";
import ProductPhoto from "../app/components/ProductPhoto";
import Reveal from "../app/components/Reveal";
import WaveDivider from "../app/components/WaveDivider";
import { usePageMeta } from "../app/seo";
import { PAGES } from "../data/pages";

export default function Productos() {
  usePageMeta(PAGES.productos);

  return (
    <main className="pt-16">
      <section className="pt-14 pb-6 bg-primary">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-accent" />
            <span className="text-accent text-xs font-bold tracking-[0.25em] uppercase">Catálogo completo</span>
          </div>
          <h1 className="font-display !font-black text-white !text-4xl md:!text-6xl uppercase !leading-none">
            Nuestros productos
          </h1>
          <nav aria-label="Ir a un producto" className="flex flex-wrap gap-2 mt-8">
            {productsFull.map((p) => (
              <a key={p.id} href={`#${p.slug}`} className="border border-white/30 text-white text-sm px-3 py-1.5 hover:bg-accent hover:border-accent transition-colors">
                {p.name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <WaveDivider top="var(--primary)" bottom="var(--background)" />
      <section className="pt-10 pb-16 bg-background">
        <div className="max-w-6xl mx-auto px-6 space-y-16">
          {productsFull.map((product, index) => (
            <article id={product.slug} key={product.id}>
              <Reveal>
                <div className={`grid md:grid-cols-2 gap-10 items-center ${index % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""}`}>
                  <div className="group aspect-[4/3] overflow-hidden border border-border">
                    <ProductPhoto product={product} eager={index === 0} />
                  </div>

                  <div>
                    {product.badge && (
                      <span className="inline-block bg-accent text-white text-[11px] font-black px-2.5 py-1 tracking-[0.15em] uppercase mb-4">
                        {product.badge}
                      </span>
                    )}
                    <span className="block text-muted-foreground text-xs uppercase tracking-[0.2em] mb-2">{product.category}</span>
                    <h2 className="font-display !font-black text-primary !text-4xl md:!text-5xl uppercase mb-4">{product.name}</h2>
                    <p className="text-foreground/75 leading-relaxed mb-6">{product.fullDescription}</p>

                    {product.presentations.length > 0 && (
                      <div className="mb-6">
                        <span className="text-xs uppercase tracking-wider text-muted-foreground block mb-2">
                          Presentaciones disponibles
                        </span>
                        <ul className="flex flex-wrap gap-2">
                          {product.presentations.map((p) => (
                            <li key={p} className="border border-border bg-card px-3 py-1.5 text-sm text-primary">{p}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="max-w-sm">
                      <ProductActions product={product} />
                    </div>
                  </div>
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

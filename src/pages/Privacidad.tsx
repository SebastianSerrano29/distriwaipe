import type { ReactNode } from "react";
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, WAREHOUSE } from "../data/company";
import { PAGES } from "../data/pages";
import { usePageMeta } from "../app/seo";

// Borrador de política de tratamiento de datos (Ley 1581 de 2012). Revísela antes de darla por final.
function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="font-display !font-black uppercase text-primary !text-2xl !leading-tight mb-3">{title}</h2>
      <div className="space-y-3 text-foreground/80 leading-relaxed">{children}</div>
    </section>
  );
}

export default function Privacidad() {
  usePageMeta(PAGES.privacidad);

  return (
    <main className="pt-16">
      <section className="py-14 bg-primary">
        <div className="max-w-3xl mx-auto px-6">
          <h1 className="font-display !font-black text-white !text-4xl md:!text-5xl uppercase !leading-none">
            Política de tratamiento de datos
          </h1>
          <p className="text-white/80 mt-4">Vigente desde noviembre de 2026.</p>
        </div>
      </section>

      <article className="max-w-3xl mx-auto px-6 py-12">
        <p className="text-foreground/80 leading-relaxed">
          En Distriwaipe respetamos la privacidad de nuestros clientes. Esta política explica qué datos
          personales recibimos, para qué los usamos y cómo puede ejercer sus derechos, de acuerdo con la
          Ley 1581 de 2012 y sus decretos reglamentarios.
        </p>

        <Block title="Responsable">
          <p>
            Distriwaipe, {WAREHOUSE.text}. Correo:{" "}
            <a href={`mailto:${EMAIL}`} className="text-accent font-semibold break-all">{EMAIL}</a>. Teléfono:{" "}
            <a href={PHONE_TEL} className="text-accent font-semibold">{PHONE_DISPLAY}</a>.
          </p>
        </Block>

        <Block title="Qué datos recibimos">
          <p>
            Su nombre, el nombre de su empresa (opcional), su teléfono y el mensaje que nos envía por
            WhatsApp, correo, llamada o el formulario de cotización.
          </p>
          <p>
            El formulario de la página no guarda sus datos: prepara un mensaje que usted decide enviar
            desde su propio WhatsApp.
          </p>
        </Block>

        <Block title="Para qué los usamos">
          <ul className="list-disc pl-5 space-y-1">
            <li>Responder sus preguntas y enviarle cotizaciones.</li>
            <li>Coordinar sus pedidos, entregas y pagos.</li>
            <li>Comunicarnos con usted sobre su pedido.</li>
          </ul>
          <p>No vendemos ni cedemos sus datos a terceros.</p>
        </Block>

        <Block title="Estadísticas y servicios externos">
          <p>
            Contamos las visitas a la página de forma anónima con Vercel Web Analytics, que no usa cookies
            ni identifica a las personas. El mapa de la sección de contacto lo muestra Google Maps, que
            tiene su propia política de privacidad.
          </p>
        </Block>

        <Block title="Sus derechos">
          <p>Como titular de los datos, usted puede:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Conocer, actualizar y corregir sus datos.</li>
            <li>Pedir prueba de la autorización que nos dio.</li>
            <li>Saber cómo hemos usado sus datos.</li>
            <li>Revocar la autorización o pedir que borremos sus datos.</li>
            <li>Presentar quejas ante la Superintendencia de Industria y Comercio.</li>
            <li>Consultar sus datos de forma gratuita.</li>
          </ul>
        </Block>

        <Block title="Cómo ejercerlos">
          <p>
            Escríbanos a <a href={`mailto:${EMAIL}`} className="text-accent font-semibold break-all">{EMAIL}</a>{" "}
            o llámenos al <a href={PHONE_TEL} className="text-accent font-semibold">{PHONE_DISPLAY}</a>.
            Respondemos las consultas en máximo 10 días hábiles y los reclamos en máximo 15 días hábiles.
          </p>
        </Block>
      </article>
    </main>
  );
}

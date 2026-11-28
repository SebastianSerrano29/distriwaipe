import ContactSection from "../app/sections/ContactSection";
import { usePageMeta } from "../app/seo";
import { PAGES } from "../data/pages";

export default function Contacto() {
  usePageMeta(PAGES.contacto);

  return (
    <main className="pt-16">
      <ContactSection asPage />
    </main>
  );
}

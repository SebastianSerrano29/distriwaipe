import AboutSection from "../app/sections/AboutSection";
import BenefitsSection from "../app/sections/BenefitsSection";
import SectorsSection from "../app/sections/SectorsSection";
import { usePageMeta } from "../app/seo";
import { PAGES } from "../data/pages";

export default function Nosotros() {
  usePageMeta(PAGES.nosotros);

  return (
    <main className="pt-16">
      <AboutSection asPage />
      <BenefitsSection />
      <SectorsSection />
    </main>
  );
}

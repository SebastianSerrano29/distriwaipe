import AboutSection from "../app/sections/AboutSection";
import BenefitsSection from "../app/sections/BenefitsSection";
import CtaBand from "../app/sections/CtaBand";
import { usePageMeta } from "../app/seo";

export default function Nosotros() {
  usePageMeta({
    title: "Quiénes somos - Fabricantes de waipe en Cali | Distriwaipe",
    description: "Distriwaipe es una microempresa colombiana que fabrica waipe en Cali desde 2003 y comercializa solventes y productos de aseo.",
    path: "/nosotros",
  });

  return (
    <main className="pt-16">
      <AboutSection asPage />
      <BenefitsSection />
      <CtaBand />
    </main>
  );
}

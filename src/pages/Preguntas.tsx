import CtaBand from "../app/sections/CtaBand";
import FaqSection from "../app/sections/FaqSection";
import { usePageMeta } from "../app/seo";

export default function Preguntas() {
  usePageMeta({
    title: "Preguntas frecuentes - Pedidos y entregas | Distriwaipe",
    description: "Pedido mínimo, entregas en Cali y alrededores, tiempos de entrega y precios por mayor en Distriwaipe.",
    path: "/preguntas",
  });

  return (
    <main className="pt-16">
      <FaqSection asPage />
      <CtaBand />
    </main>
  );
}

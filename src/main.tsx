import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import { Analytics } from "@vercel/analytics/react";
import App from "./app/App.tsx";
import Footer from "./app/components/Footer.tsx";
import Header from "./app/components/Header.tsx";
import MobileBar from "./app/components/MobileBar.tsx";
import QuotePanel from "./app/components/QuotePanel.tsx";
import WhatsAppButton from "./app/components/WhatsAppButton.tsx";
import { QuoteProvider } from "./app/quote.tsx";
import Contacto from "./pages/Contacto.tsx";
import NotFound from "./pages/NotFound.tsx";
import Nosotros from "./pages/Nosotros.tsx";
import Preguntas from "./pages/Preguntas.tsx";
import Privacidad from "./pages/Privacidad.tsx";
import Productos from "./pages/Productos.tsx";
import "./styles/index.css";

// Al cambiar de página o tocar un enlace del menú, lleva a la sección correcta.
function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    const id = location.hash.slice(1);
    if (!id) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const timer = setTimeout(() => document.getElementById(id)?.scrollIntoView(), 50);
    return () => clearTimeout(timer);
  }, [location.key]);

  return null;
}

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <QuoteProvider>
      <ScrollManager />
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/productos" element={<Productos />} />
          <Route path="/nosotros" element={<Nosotros />} />
          <Route path="/preguntas" element={<Preguntas />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/privacidad" element={<Privacidad />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
      <WhatsAppButton />
      <MobileBar />
      <QuotePanel />
    </QuoteProvider>
    <Analytics />
  </BrowserRouter>
);

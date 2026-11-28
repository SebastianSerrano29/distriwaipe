// "Mi cotización": lista de productos que el cliente arma y envía en un solo mensaje.
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { productsFull, type Product } from "../data/productsFull";

export type QuoteItem = { id: number; qty: number; presentation: string };

export type QuoteLine = QuoteItem & { product: Product };

type QuoteApi = {
  lines: QuoteLine[];
  has: (id: number) => boolean;
  add: (id: number) => void;
  remove: (id: number) => void;
  update: (id: number, changes: Partial<Omit<QuoteItem, "id">>) => void;
  clear: () => void;
  open: boolean;
  setOpen: (open: boolean) => void;
};

const STORAGE_KEY = "distriwaipe-cotizacion";
const QuoteContext = createContext<QuoteApi | null>(null);

function loadItems(): QuoteItem[] {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(saved)) return [];
    return saved.filter(
      (i) => productsFull.some((p) => p.id === i?.id) && Number.isInteger(i.qty) && i.qty > 0
    );
  } catch {
    return [];
  }
}

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>(loadItems);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Sin almacenamiento (modo privado): la lista dura mientras la página esté abierta.
    }
  }, [items]);

  const api = useMemo<QuoteApi>(
    () => ({
      lines: items.map((item) => ({
        ...item,
        product: productsFull.find((p) => p.id === item.id)!,
      })),
      has: (id) => items.some((i) => i.id === id),
      add: (id) =>
        setItems((list) => {
          if (list.some((i) => i.id === id)) return list;
          const product = productsFull.find((p) => p.id === id);
          return [...list, { id, qty: 1, presentation: product?.presentations[0] ?? "" }];
        }),
      remove: (id) => setItems((list) => list.filter((i) => i.id !== id)),
      update: (id, changes) =>
        setItems((list) => list.map((i) => (i.id === id ? { ...i, ...changes } : i))),
      clear: () => setItems([]),
      open,
      setOpen,
    }),
    [items, open]
  );

  return <QuoteContext.Provider value={api}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const api = useContext(QuoteContext);
  if (!api) throw new Error("useQuote debe usarse dentro de QuoteProvider");
  return api;
}

export function formatLines(lines: QuoteLine[]) {
  return lines
    .map((l) => `• ${l.qty} × ${l.product.name}${l.presentation ? ` (${l.presentation})` : ""}`)
    .join("\n");
}

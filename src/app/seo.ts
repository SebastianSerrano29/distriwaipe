// Título, descripción y dirección "oficial" (canonical) propios de cada página para Google.
import { useEffect } from "react";

const SITE = "https://distriwaipe.com";

function setTag(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

const meta = (key: "name" | "property", name: string) => () => {
  const el = document.createElement("meta");
  el.setAttribute(key, name);
  return el;
};

export function usePageMeta(options: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}) {
  const { title, description, path, noindex = false } = options;

  useEffect(() => {
    const url = SITE + path;
    document.title = title;
    setTag('meta[name="description"]', meta("name", "description"), "content", description);
    setTag('meta[property="og:url"]', meta("property", "og:url"), "content", url);

    if (noindex) {
      setTag('meta[name="robots"]', meta("name", "robots"), "content", "noindex");
      document.head.querySelector('link[rel="canonical"]')?.remove();
    } else {
      document.head.querySelector('meta[name="robots"]')?.remove();
      setTag(
        'link[rel="canonical"]',
        () => {
          const el = document.createElement("link");
          el.rel = "canonical";
          return el;
        },
        "href",
        url
      );
    }
  }, [title, description, path, noindex]);
}

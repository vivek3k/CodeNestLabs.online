import { useEffect } from "react";

interface DocumentMeta {
  title: string;
  description: string;
  /** Absolute canonical URL for the page (also used for og:url). */
  canonicalUrl?: string;
}

/** Sets an attribute on an existing head element (or a new one) and returns a function that restores it. */
const setHeadAttr = (selector: string, create: () => HTMLElement, attr: string, value: string) => {
  let el = document.head.querySelector<HTMLElement>(selector);
  const created = !el;
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  const previous = el.getAttribute(attr);
  el.setAttribute(attr, value);
  return () => {
    if (created) el?.remove();
    else if (previous !== null) el?.setAttribute(attr, previous);
  };
};

const meta = (attr: "name" | "property", key: string, content: string) =>
  setHeadAttr(
    `meta[${attr}="${key}"]`,
    () => {
      const el = document.createElement("meta");
      el.setAttribute(attr, key);
      return el;
    },
    "content",
    content
  );

/** Sets per-page title, description, social and canonical tags; restores the previous values on unmount. */
export function useDocumentMeta({ title, description, canonicalUrl }: DocumentMeta) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;

    const restores = [
      meta("name", "description", description),
      meta("property", "og:title", title),
      meta("property", "og:description", description),
      meta("name", "twitter:title", title),
      meta("name", "twitter:description", description),
    ];

    if (canonicalUrl) {
      restores.push(
        meta("property", "og:url", canonicalUrl),
        setHeadAttr(
          'link[rel="canonical"]',
          () => {
            const el = document.createElement("link");
            el.rel = "canonical";
            return el;
          },
          "href",
          canonicalUrl
        )
      );
    }

    return () => {
      document.title = previousTitle;
      restores.forEach((restore) => restore());
    };
  }, [title, description, canonicalUrl]);
}

export const SITE_URL = "https://successo.domarketingconsulting.com";
export const SITE_NAME = "Agroindustrias Successo";

export const abs = (path: string) =>
  path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

type HeadOpts = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "product";
  image?: string;
  keywords?: string;
};

/** Metadatos completos (canonical, og, twitter) para una ruta hoja. */
export function pageHead({ title, description, path, type = "website", image, keywords }: HeadOpts) {
  const safeTitle = title.slice(0, 60);
  const url = abs(path);
  const meta: Array<Record<string, string>> = [
    { title: safeTitle },
    { name: "description", content: description },
    { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
    { property: "og:title", content: safeTitle },
    { property: "og:description", content: description },
    { property: "og:type", content: type },
    { property: "og:url", content: url },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:locale", content: "es_GT" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: safeTitle },
    { name: "twitter:description", content: description },
  ];
  if (keywords) meta.push({ name: "keywords", content: keywords });
  if (image?.startsWith("https://")) {
    meta.push({ property: "og:image", content: abs(image) });
    meta.push({ name: "twitter:image", content: abs(image) });
  }
  return { meta, links: [{ rel: "canonical", href: url }] };
}

/** BreadcrumbList JSON-LD listo para head().scripts */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        item: abs(it.path),
      })),
    }),
  };
}

export function jsonLd(data: unknown) {
  return { type: "application/ld+json", children: JSON.stringify(data) };
}

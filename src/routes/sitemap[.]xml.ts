import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { products, categoryGroups } from "@/data/products";
import { blogPosts } from "@/data/blog";
import { SITE_URL } from "@/lib/seo";

interface SitemapEntry {
  path: string;
  changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  priority?: string;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const entries: SitemapEntry[] = [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/nosotros", changefreq: "monthly", priority: "0.8" },
          { path: "/b-corp", changefreq: "monthly", priority: "0.8" },
          { path: "/soluciones", changefreq: "weekly", priority: "0.9" },
          { path: "/pack-suelo-sano", changefreq: "monthly", priority: "0.8" },
          { path: "/planes-de-manejo", changefreq: "monthly", priority: "0.8" },
          { path: "/instructivos", changefreq: "monthly", priority: "0.7" },
          { path: "/testimoniales", changefreq: "monthly", priority: "0.7" },
          { path: "/blog", changefreq: "weekly", priority: "0.8" },
          { path: "/contacto", changefreq: "monthly", priority: "0.9" },
          { path: "/llms.txt", changefreq: "monthly", priority: "0.3" },
          ...categoryGroups.map((g) => ({
            path: `/soluciones/${g.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          ...products.map((p) => ({
            path: `/productos/${p.slug}`,
            changefreq: "monthly" as const,
            priority: "0.7",
          })),
          ...blogPosts.map((p) => ({
            path: `/blog/${p.slug}`,
            changefreq: "monthly" as const,
            priority: "0.6",
          })),
        ];

        const urls = entries.map((e) =>
          [
            `  <url>`,
            `    <loc>${SITE_URL}${e.path}</loc>`,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
            `  </url>`,
          ]
            .filter(Boolean)
            .join("\n"),
        );

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});

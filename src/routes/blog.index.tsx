import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { OrganicBlobs } from "@/components/OrganicBlobs";
import { blogPosts } from "@/data/blog";
import { pageHead, breadcrumbJsonLd, jsonLd, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    ...pageHead({
      title: "Blog técnico: boletines y casos de campo | Successo",
      description:
        "Boletines técnicos y resultados de campo con bioinsumos Successo en café, banano, melón, brócoli, sandía, ejote francés y ornamentales.",
      path: "/blog",
    }),
    scripts: [
      breadcrumbJsonLd([
        { name: "Inicio", path: "/" },
        { name: "Blog", path: "/blog" },
      ]),
      jsonLd({
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Blog técnico Successo",
        url: `${SITE_URL}/blog`,
        blogPost: blogPosts.map((p) => ({
          "@type": "BlogPosting",
          headline: p.title,
          description: p.excerpt,
          url: `${SITE_URL}/blog/${p.slug}`,
        })),
      }),
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <div>
      <section className="relative overflow-hidden bg-background py-12">
        <OrganicBlobs className="opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading
            as="h1"
            eyebrow="Blog & boletines"
            title="Blog técnico de bioinsumos y resultados de campo"
            description="Boletines informativos, hojas técnicas y programas de manejo con resultados reales de campo en café, melón, sandía, brócoli, ejote francés, banano y ornamentales."
          />
        </div>
      </section>
      <section className="defer-paint surface-tint pb-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-10">
          {blogPosts.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 90} className="flex">
            <Link
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="group flex w-full flex-col overflow-hidden rounded-3xl border border-border bg-white transition-all duration-500 hover:-translate-y-2 hover:border-leaf hover:shadow-2xl hover:shadow-leaf/10"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-leaf-soft">
                <img
                  src={p.image}
                  alt={p.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute left-4 top-4 border-l-[3px] border-leaf bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-leaf-deep backdrop-blur [border-radius:2px_14px_2px_14px]">
                  {p.crop}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="text-xs font-semibold uppercase tracking-widest text-leaf-deep">{p.category}</div>
                <h3 className="mt-2 flex-1 font-display text-xl font-bold text-bark">{p.title}</h3>
                <p className="mt-3 text-sm text-earth line-clamp-3">{p.excerpt}</p>
                <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf-deep">
                  Leer nota <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
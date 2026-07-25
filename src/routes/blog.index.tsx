import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { blogPosts } from "@/data/blog";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog · Successo" },
      { name: "description", content: "Boletines, casos de campo y noticias del Grupo Novigo Natura y Agroindustrias Successo." },
      { property: "og:title", content: "Blog · Successo" },
      { property: "og:description", content: "Contenido técnico y casos de campo con bioinsumos Successo." },
    ],
  }),
  component: BlogIndex,
});

function BlogIndex() {
  return (
    <div>
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Blog & boletines"
            title="Ciencia biológica aplicada al campo."
            description="Boletines técnicos y notas de resultados con productos Successo en cultivos de la región."
          />
        </div>
      </section>
      <section className="bg-cream pb-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-10">
          {blogPosts.map((p) => (
            <Link
              key={p.slug}
              to="/blog/$slug"
              params={{ slug: p.slug }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-white transition-all hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="aspect-[16/10] overflow-hidden bg-leaf-soft">
                <img src={p.image} alt={p.title} className="h-full w-full object-cover transition-transform group-hover:scale-105" loading="lazy" />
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
          ))}
        </div>
      </section>
    </div>
  );
}
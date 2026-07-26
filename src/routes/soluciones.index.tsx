import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { OrganicTag } from "@/components/OrganicTag";
import { Reveal } from "@/components/Reveal";
import { categoryGroups, productsByGroup } from "@/data/products";

export const Route = createFileRoute("/soluciones/")({
  head: () => ({
    meta: [
      { title: "Soluciones biológicas · Successo" },
      { name: "description", content: "Explora el portafolio Successo: sanidad vegetal, nutrición, bioestimulantes, coadyuvantes, biorremediadores, control etológico, rodenticidas y pecuario." },
      { property: "og:title", content: "Soluciones biológicas · Successo" },
      { property: "og:description", content: "Bioinsumos microbiológicos y tecnologías sustentables para cada etapa del cultivo." },
    ],
  }),
  component: SolucionesIndex,
});

function SolucionesIndex() {
  return (
    <div>
      <section className="relative overflow-hidden bg-leaf-deep py-14 text-white">
        <div className="absolute inset-0 hero-radial" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <OrganicTag tone="dark">Portafolio</OrganicTag>
          <h1 className="mt-6 max-w-3xl font-display text-5xl font-extrabold leading-tight sm:text-6xl">
            Un bioinsumo para cada momento del cultivo.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/85">
            Siete líneas complementarias que trabajan en sinergia para resolver los retos de sanidad,
            nutrición y sostenibilidad en agricultura de alto valor.
          </p>
        </div>
      </section>

      <section className="bg-background py-12">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-10">
          {categoryGroups.map((g, i) => {
            const items = productsByGroup(g.slug);
            return (
              <div key={g.slug}>
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                  <div className="max-w-2xl">
                    <div className="text-xs font-semibold uppercase tracking-widest text-leaf-deep">
                      Línea 0{i + 1} · {g.tagline}
                    </div>
                    <h2 className="mt-3 font-display text-3xl font-bold text-bark md:text-4xl">
                      {g.title}
                    </h2>
                    <p className="mt-3 text-earth">{g.description}</p>
                  </div>
                  <Link
                    to="/soluciones/$slug"
                    params={{ slug: g.slug }}
                    className="inline-flex items-center gap-2 self-start rounded-full border border-bark px-5 py-2.5 text-sm font-semibold text-bark hover:bg-bark hover:text-white"
                  >
                    Ver línea completa <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <Reveal className="reveal-group mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {items.map((p) => (
                    <Link
                      key={p.slug}
                      to="/productos/$slug"
                      params={{ slug: p.slug }}
                      className="group border border-border bg-cream p-5 transition-all duration-500 hover:-translate-y-1.5 hover:border-leaf hover:bg-white hover:shadow-xl [border-radius:4px_28px_4px_28px]"
                    >
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-leaf-deep">
                        {p.type}
                      </div>
                      <div className="mt-2 font-display text-lg font-bold text-bark">
                        {p.nameNational}
                      </div>
                      {p.nameInternational && (
                        <div className="mt-0.5 text-xs text-earth">Int'l: {p.nameInternational}</div>
                      )}
                      <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-bark">
                        Ficha <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  ))}
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
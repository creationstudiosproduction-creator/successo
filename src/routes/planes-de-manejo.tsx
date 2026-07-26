import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import coffeeImg from "@/assets/crop-coffee.webp";
import bananaImg from "@/assets/crop-banana.webp";
import avocadoImg from "@/assets/crop-avocado.webp";

export const Route = createFileRoute("/planes-de-manejo")({
  head: () => ({
    meta: [
      { title: "Planes de manejo por cultivo · Successo" },
      { name: "description", content: "Programas biológicos Successo diseñados por cultivo: café, banano, aguacate, hortalizas, ornamentales y más." },
      { property: "og:title", content: "Planes de manejo por cultivo · Successo" },
      { property: "og:description", content: "Protocolos integrales de sanidad y nutrición para cada etapa fenológica." },
    ],
  }),
  component: PlanesPage,
});

const plans = [
  {
    img: coffeeImg,
    crop: "Café",
    focus: "Broca, roya y nutrición balanceada",
    products: ["Metaveria 40 EW", "Royano", "Chrisanto", "Bonasol"],
  },
  {
    img: bananaImg,
    crop: "Banano",
    focus: "Sigatoka, picudo negro y tortuguilla",
    products: ["Sigano", "BioBTBP", "Metaveria 40 EW", "Grundo Ca"],
  },
  {
    img: avocadoImg,
    crop: "Aguacate",
    focus: "Barrenador, trips y cuaje",
    products: ["Metaveria 40 EW", "Crassus K", "Stalo Ca+B", "TrihB"],
  },
];

function PlanesPage() {
  return (
    <div>
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Planes de manejo"
            title="Protocolos biológicos diseñados por cultivo."
            description="Combinamos productos, dosis y momentos de aplicación para lograr el mejor resultado en cada etapa fenológica."
          />
        </div>
      </section>
      <section className="bg-cream py-8 pb-24">
        <Reveal className="reveal-group mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-10">
          {plans.map((p) => (
            <div key={p.crop} className="overflow-hidden border border-border bg-white shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl [border-radius:8px_44px_8px_44px]">
              <div className="relative aspect-[4/3]">
                <img src={p.img} alt={p.crop} className="h-full w-full object-cover" loading="lazy" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bark/80 to-transparent p-5">
                  <div className="text-xs font-semibold uppercase tracking-widest text-white/70">Cultivo</div>
                  <div className="font-display text-3xl font-bold text-white">{p.crop}</div>
                </div>
              </div>
              <div className="p-6">
                <div className="text-xs font-semibold uppercase tracking-widest text-leaf-deep">Enfoque</div>
                <p className="mt-1 text-sm text-bark">{p.focus}</p>
                <div className="mt-5 text-xs font-semibold uppercase tracking-widest text-leaf-deep">Programa base</div>
                <ul className="mt-2 space-y-1.5">
                  {p.products.map((pr) => (
                    <li key={pr} className="flex items-center gap-2 text-sm text-bark">
                      <span className="h-1.5 w-1.5 rounded-full bg-leaf" /> {pr}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contacto"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-leaf px-4 py-2 text-xs font-semibold text-white hover:bg-leaf-deep"
                >
                  Solicitar plan completo
                </Link>
              </div>
            </div>
          ))}
        </Reveal>
      </section>
    </div>
  );
}
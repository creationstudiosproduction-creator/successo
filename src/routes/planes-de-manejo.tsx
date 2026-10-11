import { createFileRoute, Link } from "@tanstack/react-router";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import coffeeImg from "@/assets/plan-cafe.webp";
import bananaImg from "@/assets/plan-banano.webp";
import avocadoImg from "@/assets/plan-aguacate.webp";
import { pageHead, breadcrumbJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/planes-de-manejo")({
  head: () => ({
    ...pageHead({
      title: "Planes de manejo biológico por cultivo | Successo",
      description:
        "Programas biológicos Successo por cultivo y etapa fenológica: café, banano, aguacate, hortalizas, melón, ornamentales y más. Asesoría técnica gratuita.",
      path: "/planes-de-manejo",
    }),
    scripts: [
      breadcrumbJsonLd([
        { name: "Inicio", path: "/" },
        { name: "Planes de manejo", path: "/planes-de-manejo" },
      ]),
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
      <section className="defer-paint bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading as="h1"
            eyebrow="Planes de manejo"
            title="Protocolos biológicos diseñados por cultivo."
            description="Combinamos productos, dosis y momentos de aplicación para lograr el mejor resultado en cada etapa fenológica."
          />
        </div>
      </section>
      <section className="defer-paint surface-tint py-8 pb-14">
        <Reveal className="reveal-group mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-10">
          {plans.map((p) => (
            <div key={p.crop} className="overflow-hidden border border-border bg-white shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:shadow-2xl [border-radius:8px_44px_8px_44px]">
              <div className="relative aspect-[4/3]">
                <img src={p.img} alt={p.crop} className="scroll-parallax h-full w-full object-cover" width={1152} height={768} loading="lazy" decoding="async" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bark/80 to-transparent p-5">
                  <div className="text-xs font-semibold uppercase tracking-widest text-white/90">Cultivo</div>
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
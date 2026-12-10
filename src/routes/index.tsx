import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Leaf, Sprout, ShieldCheck, FlaskConical, Bug, Droplets, Beaker, Rat } from "lucide-react";
import heroImg from "@/assets/hero-fields.webp";
import heroImgSmall from "@/assets/hero-fields-800.webp";
import leafImg from "@/assets/leaf-macro.webp";
import soilMicrobiomeImg from "@/assets/soil-microbiome.webp";
import heroLeafImg from "@/assets/hero-leaf.webp";
import labImg from "@/assets/lab-indoor.webp";
import coffeeImg from "@/assets/crop-coffee.webp";
import bananaImg from "@/assets/crop-banana.webp";
import avocadoImg from "@/assets/crop-avocado.webp";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductCard } from "@/components/ProductCard";
import { ContactForm } from "@/components/ContactForm";
import { OrganicTag } from "@/components/OrganicTag";
import { OrganicBlobs } from "@/components/OrganicBlobs";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/CountUp";
import { categoryGroups, products } from "@/data/products";
import { pageHead, jsonLd, SITE_URL } from "@/lib/seo";

const HERO_SRCSET = `${heroImgSmall} 800w, ${heroImg} 1400w`;

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead({
      title: "Bioinsumos agrícolas en Guatemala | Agroindustrias Successo",
      description:
        "Insecticidas y fungicidas microbiológicos, nematicidas biológicos, bioestimulantes y nutrición vegetal. Asesoría técnica Successo por WhatsApp: +502 2299 5800.",
      path: "/",
      keywords:
        "bioinsumos Guatemala, insecticida microbiológico, fungicida biológico, nematicida biológico, bioestimulantes, Metaveria, TrihB, agricultura sustentable",
    }),
    links: [
      { rel: "canonical", href: `${SITE_URL}/` },
      {
        rel: "preload",
        as: "image",
        href: heroImg,
        imageSrcSet: HERO_SRCSET,
        imageSizes: "100vw",
        fetchPriority: "high",
      },
    ],
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "¿Qué es Agroindustrias Successo?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Successo es la marca comercial del Grupo Novigo Natura que desarrolla y distribuye bioinsumos agrícolas: insecticidas y fungicidas microbiológicos, nematicidas biológicos, bioestimulantes, nutrición vegetal, coadyuvantes, biorremediadores, control etológico, rodenticidas y línea pecuaria.",
            },
          },
          {
            "@type": "Question",
            name: "¿Dónde puedo comprar bioinsumos Successo en Guatemala?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "La sede corporativa está en Ciudad San Cristóbal, zona 8 de Mixco, Guatemala, con cobertura nacional y distribuidores autorizados. Puedes solicitar cotización por WhatsApp al +502 2299 5800.",
            },
          },
          {
            "@type": "Question",
            name: "¿Los productos Successo son compatibles con producción de exportación?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Sí. Son bioinsumos de origen biológico con registros vigentes, aptos para programas de manejo integrado y producción de exportación con residualidad controlada.",
            },
          },
        ],
      }),
      jsonLd({
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Líneas de solución Successo",
        itemListElement: categoryGroups.map((g, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: g.title,
          url: `${SITE_URL}/soluciones/${g.slug}`,
        })),
      }),
    ],
  }),
  component: Home,
});

const highlightSlugs = ["metaveria-40-ew", "trihb", "chrisanto", "biobtbp"];
const values = ["Tenacidad", "Innovación", "Eficiencia", "Respeto", "Responsabilidad", "Amor"];

const groupIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  sanidad: ShieldCheck,
  nutricion: Sprout,
  coadyuvantes: Droplets,
  biorremediadores: FlaskConical,
  etologico: Bug,
  rodenticidas: Rat,
  pecuario: Beaker,
};

function Home() {
  const featured = highlightSlugs
    .map((s) => products.find((p) => p.slug === s))
    .filter(Boolean) as typeof products;

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            srcSet={HERO_SRCSET}
            sizes="100vw"
            alt=""
            className="boot-bg h-full w-full scale-105 object-cover"
            width={1400}
            height={875}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <div className="boot-veil absolute inset-0 bg-gradient-to-br from-bark/85 via-leaf-deep/70 to-leaf/50" />
          <OrganicBlobs className="boot-veil opacity-50 mix-blend-soft-light [animation-delay:220ms]" />
        </div>
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pt-14 pb-16 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pt-16 lg:pb-20">
          <div className="lg:col-span-7">
            <Reveal immediate>
              <OrganicTag tone="dark">Grupo Novigo Natura</OrganicTag>
            </Reveal>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
              <Reveal immediate delay={90} as="span" variant="mask" className="block">
                <span className="block pb-[0.12em]">Bioinsumos agrícolas</span>
              </Reveal>
              <Reveal immediate delay={200} as="span" variant="mask" className="block">
                <span className="block text-[color:var(--leaf-soft)]">
                  Desintoxicando el planeta, un cultivo a la vez.
                </span>
              </Reveal>
            </h1>
            <Reveal immediate as="p" delay={300} className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
              Tecnología biológica que controla plagas y enfermedades, regenera el suelo y
              produce más y mejores alimentos.
            </Reveal>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { icon: ShieldCheck, t: "Sanidad vegetal" },
                { icon: Sprout, t: "Nutrición" },
                { icon: FlaskConical, t: "Biorremediación" },
              ].map(({ icon: Icon, t }, i) => (
                <Reveal
                  key={t}
                  immediate
                  as="span"
                  variant="scale"
                  delay={340 + i * 90}
                  className="inline-flex items-center gap-2 border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur [border-radius:4px_16px_4px_16px]"
                >
                  <Icon className="h-3.5 w-3.5 animate-sway text-[color:var(--leaf-soft)]" />
                  {t}
                </Reveal>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Reveal immediate as="span" variant="scale" delay={470} className="inline-flex">
                <Link
                  to="/soluciones"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-bark shadow-lg transition-all hover:-translate-y-1 hover:shadow-2xl"
                >
                  Ver soluciones <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Reveal>
              <Reveal immediate as="span" variant="scale" delay={540} className="inline-flex">
                <Link
                  to="/contacto"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition-all hover:-translate-y-1 hover:bg-white/15"
                >
                  Contáctanos
                </Link>
              </Reveal>
            </div>

            <div className="mt-8 grid w-full grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-4">
              {[
                { v: 30, prefix: "+", suffix: "", l: "Bioinsumos" },
                { v: 3, prefix: "", suffix: "", l: "Países" },
                { v: 15, prefix: "+", suffix: "", l: "Cultivos" },
                { v: 100, prefix: "", suffix: "%", l: "Biológico" },
              ].map((s, i) => (
                <Reveal
                  key={s.l}
                  immediate
                  variant="up"
                  delay={560 + i * 70}
                  className="group transition-transform duration-500 hover:-translate-y-1"
                >
                  <CountUp
                    value={s.v}
                    prefix={s.prefix}
                    suffix={s.suffix}
                    className="font-display text-2xl font-bold tabular-nums text-white sm:text-3xl"
                  />
                  <div className="mt-1 h-[2px] w-8 origin-left scale-x-50 bg-gradient-to-r from-[color:var(--leaf-soft)] to-[color:var(--ember-soft)] transition-transform duration-500 group-hover:scale-x-100" />
                  <div className="mt-1 text-[10px] uppercase tracking-widest text-white/90">{s.l}</div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal immediate delay={180} variant="scale" className="relative hidden lg:col-span-5 lg:block">
            <div className="relative">
              <img
                src={heroLeafImg}
                alt="Hoja saludable con gotas de rocío, representando la vitalidad de los cultivos tratados con bioinsumos"
                className="aspect-[4/5] w-full object-cover shadow-2xl [border-radius:3rem_6rem_3rem_6rem]"
                width={880}
                height={1100}
                loading="lazy"
                decoding="async"
              />
              <Reveal immediate delay={470} variant="left" className="absolute -left-8 top-10 w-40">
                <div className="animate-float-slow overflow-hidden bg-white/95 p-2 shadow-xl [border-radius:1rem_2.5rem_1rem_2.5rem]">
                  <img
                    src={labImg}
                    alt="Investigadora en laboratorio de biotecnología agrícola"
                    className="aspect-[4/3] w-full object-cover [border-radius:0.6rem_2rem_0.6rem_2rem]"
                    width={480}
                    height={360}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </Reveal>
              <Reveal immediate delay={600} variant="scale" className="absolute -bottom-5 -left-4">
                <div className="animate-drift bg-white p-4 shadow-xl ring-1 ring-border [border-radius:1rem_2.5rem_1rem_2.5rem]">
                  <div className="flex items-center gap-2">
                    <span className="grid h-9 w-9 place-items-center bg-leaf-soft text-leaf-deep [border-radius:60%_40%_50%_50%/50%_50%_45%_55%]">
                      <Leaf className="h-4 w-4 animate-sway" />
                    </span>
                    <div>
                      <div className="font-display text-lg font-bold leading-none text-bark">Bioinsumos</div>
                      <div className="text-[11px] text-earth">Tecnología y microorganismos</div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Manifiesto */}
      <section className="defer-paint relative overflow-hidden surface-tint py-14">
        <OrganicBlobs className="opacity-70" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
          <div className="relative">
            <Reveal immediate delay={380} variant="mask" className="overflow-hidden [border-radius:2rem_5rem_2rem_5rem]">
              <img
                src={soilMicrobiomeImg}
                alt="Raíces de una planta joven en suelo con materia orgánica y lombrices"
                className="scroll-parallax aspect-[4/5] w-full object-cover shadow-2xl [border-radius:2rem_5rem_2rem_5rem]"
                width={938}
                height={1100}
                loading="lazy"
                decoding="async"
              />
            </Reveal>
            <Reveal immediate delay={620} variant="scale" className="absolute -bottom-6 -right-6 hidden max-w-xs md:block">
              <div className="animate-float-slow border-l-[3px] border-[color:var(--ember)] bg-white p-5 shadow-xl ring-1 ring-border [border-radius:1rem_2.5rem_1rem_2.5rem]">
                <div className="text-xs font-semibold uppercase tracking-widest text-leaf-700">Misión</div>
                <p className="mt-2 font-display text-lg font-semibold text-bark">
                  Devolver el equilibrio a la naturaleza de forma nativa.
                </p>
              </div>
            </Reveal>
          </div>
          <div>
            <Reveal immediate delay={420} variant="right">
              <SectionHeading
                eyebrow="Nuestro propósito"
                title={<>Tomamos lo mejor de la naturaleza para <span className="text-leaf-deep">multiplicar la vida</span>.</>}
                description="Investigamos, formulamos y producimos consorcios microbiológicos que controlan hongos, bacterias, insectos y nematodos, restauran suelos y potencian la productividad de cultivos alrededor del mundo."
              />
            </Reveal>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { t: "Visión", d: "Desintoxicar el planeta." },
                { t: "Alcance", d: "Guatemala, México y Chile con proyección internacional." },
                { t: "I+D", d: "Alianzas con centros de investigación líderes." },
                { t: "Pecuario", d: "Incursionando en sanidad pecuaria y acuícola." },
              ].map((c, i) => (
                <Reveal
                  key={c.t}
                  immediate
                  variant={i % 2 === 0 ? "tilt" : "up"}
                  delay={520 + i * 80}
                  className="border-l-[3px] border-leaf/50 bg-cream p-5 transition-all duration-500 hover:-translate-y-1 hover:border-leaf hover:shadow-lg [border-radius:2px_20px_2px_20px]"
                >
                  <div className="text-xs font-semibold uppercase tracking-widest text-leaf-deep">{c.t}</div>
                  <p className="mt-2 text-sm text-bark">{c.d}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Soluciones grid */}
      <section className="defer-paint relative overflow-hidden bg-background py-14">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Portafolio"
              title={<>Un ecosistema completo <br /> de soluciones biológicas.</>}
              description="Del suelo al fruto: sanidad vegetal, nutrición, coadyuvantes, biorremediación, control etológico y ahora también soluciones pecuarias."
            />
            <Link
              to="/soluciones"
              className="inline-flex items-center gap-2 self-start rounded-full border border-bark px-5 py-2.5 text-sm font-semibold text-bark transition-all hover:-translate-y-0.5 hover:bg-bark hover:text-white"
            >
              Ver todas <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categoryGroups.map((g, i) => {
              const Icon = groupIcons[g.slug] ?? Leaf;
              return (
                <Reveal key={g.slug} delay={(i % 3) * 90} variant="tilt" className="flex">
                <Link
                  to="/soluciones/$slug"
                  params={{ slug: g.slug }}
                  className="group relative w-full overflow-hidden border border-border bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-leaf-400 hover:shadow-2xl hover:shadow-leaf/15 [border-radius:8px_44px_8px_44px]"
                >
                  <div className="absolute right-0 top-0 h-36 w-36 -translate-y-10 translate-x-10 bg-leaf-200/70 blur-2xl transition-transform duration-700 group-hover:scale-150 [border-radius:62%_38%_46%_54%/48%_56%_44%_52%]" />
                  <div className="relative">
                    <div className="grid h-12 w-12 place-items-center bg-gradient-to-br from-leaf-200 to-leaf-100 text-leaf-800 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 [border-radius:8px_20px_8px_20px]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="mt-6 text-xs font-semibold uppercase tracking-widest text-[color:var(--ember-deep)]">
                      0{i + 1}
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold text-bark">{g.title}</h3>
                    <p className="mt-1 text-sm font-medium text-leaf-700">{g.tagline}</p>
                    <p className="mt-4 text-sm text-earth">{g.description}</p>
                    <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-bark">
                      Explorar <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="defer-paint surface-tint py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading
            eyebrow="Productos destacados"
            title={<>Fichas técnicas <span className="text-leaf-deep">al alcance</span>.</>}
            description="Nuestros productos más solicitados por productores en toda la región."
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <Reveal key={p.slug} delay={featured.indexOf(p) * 90} variant="scale" className="flex">
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values marquee */}
      <section className="overflow-hidden border-y border-border bg-gradient-to-r from-leaf-800 via-leaf-600 to-leaf-700 py-8 text-white">
        <div className="marquee-track gap-10 text-sm font-semibold uppercase tracking-[0.25em]">
          {[...values, ...values, ...values, ...values].map((v, i) => (
            <span key={`${v}-${i}`} className="flex shrink-0 items-center gap-10 whitespace-nowrap">
              {v}
              <span className="text-white/80">◆</span>
            </span>
          ))}
        </div>
      </section>

      {/* Grupo Novigo + crops */}
      <section className="defer-paint bg-background py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Grupo Novigo Natura"
                title={<>Un consorcio con <span className="text-leaf-deep">presencia regional</span>.</>}
                description="Successo es la marca comercial que integra el trabajo agrícola del Grupo Novigo Natura, con operaciones y aliados estratégicos en Guatemala, México y Chile."
              />
              <div className="mt-8 space-y-3">
                {[
                  ["Guatemala", "Sede corporativa · Ciudad San Cristóbal, zona 8 de Mixco"],
                  ["México", "Distribución y operación agrícola"],
                  ["Chile", "Investigación y desarrollo microbiológico"],
                ].map(([c, d]) => (
                  <div className="flex items-center justify-between border-l-[3px] border-leaf-300 bg-cream p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[color:var(--ember)] hover:shadow-lg [border-radius:2px_24px_2px_24px]" key={c}>
                    <div>
                      <div className="font-display text-lg font-bold text-bark">{c}</div>
                      <div className="text-sm text-earth">{d}</div>
                    </div>
                    <div className="grid h-10 w-10 place-items-center bg-leaf-200 text-leaf-800 [border-radius:60%_40%_50%_50%/50%_50%_45%_55%]">
                      <Leaf className="h-4 w-4" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Reveal delay={120} variant="scale" className="grid grid-cols-2 gap-4">
              {[
                [coffeeImg, "Café"],
                [bananaImg, "Banano"],
                [avocadoImg, "Aguacate"],
                [labImg, "I+D"],
              ].map(([src, label], i) => (
                <div
                  key={label as string}
                  className={`group relative overflow-hidden [border-radius:12px_48px_12px_48px] ${i % 2 ? "mt-8" : ""}`}
                >
                  <img
                    src={src as string}
                    alt={label as string}
                    className="aspect-[4/5] h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bark/70 to-transparent" />
                  <div className="absolute bottom-4 left-4 border-l-[3px] border-leaf bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-bark [border-radius:2px_14px_2px_14px]">
                    {label as string}
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA + short contact */}
      <section className="defer-paint relative overflow-hidden surface-tint py-14">
        <OrganicBlobs className="opacity-60" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-5 lg:px-10">
          <Reveal className="lg:col-span-2">
            <SectionHeading
              eyebrow="Hablemos"
              title={<>Tu próximo ciclo empieza <span className="text-leaf-deep">con Successo</span>.</>}
              description="Cuéntanos qué cultivas y qué reto quieres resolver. Un asesor técnico te contactará por WhatsApp con una propuesta a la medida."
            />
            <div className="mt-8 animate-float-slow bg-cream p-6 ring-1 ring-border [border-radius:8px_40px_8px_40px]">
              <div className="text-xs font-semibold uppercase tracking-widest text-leaf-deep">WhatsApp directo</div>
              <p className="mt-2 font-display text-2xl font-bold text-bark">+502 2299 5800</p>
              <p className="mt-1 text-sm text-earth">Atención inmediata para productores y distribuidores.</p>
            </div>
          </Reveal>
          <Reveal delay={120} className="bg-cream p-8 ring-1 ring-border [border-radius:8px_48px_8px_48px] lg:col-span-3">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}

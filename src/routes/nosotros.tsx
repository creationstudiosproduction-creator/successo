import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { OrganicTag } from "@/components/OrganicTag";
import labImg from "@/assets/lab-indoor.webp";
import leafImg from "@/assets/leaf-macro.webp";
import { Award, Globe2, HeartHandshake, Leaf, Microscope, Rocket, ShieldCheck, Sparkles } from "lucide-react";
import { pageHead, breadcrumbJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/nosotros")({
  head: () => ({
    ...pageHead({
      title: "Nosotros | Agroindustrias Successo · Grupo Novigo Natura",
      description:
        "Successo, marca del Grupo Novigo Natura: misión, visión, valores, investigación y presencia en Guatemala, México y Chile con tecnología biológica.",
      path: "/nosotros",
    }),
    scripts: [
      breadcrumbJsonLd([
        { name: "Inicio", path: "/" },
        { name: "Nosotros", path: "/nosotros" },
      ]),
    ],
  }),
  component: NosotrosPage,
});

const values = [
  { t: "Integridad", d: "No hay dinero ni proyecto en el mundo que nos tiente a perderla: no mentimos, no robamos, damos el ejemplo.", icon: ShieldCheck },
  { t: "Colaboración", d: "Siempre ayudamos y pedimos ayuda cuando se necesite. Somos familia y nos apoyamos. Todos somos Successo.", icon: HeartHandshake },
  { t: "Buena Actitud", d: "Olvidamos rápido el pasado, somos amables, nos saludamos y enfrentamos los retos en positivo.", icon: Sparkles },
  { t: "Pasión", d: "Hacer las cosas cotidianas extraordinariamente bien: nos encanta lo que hacemos.", icon: Rocket },
  { t: "Innovación", d: "Curiosidad por ver el más allá: lo que tengo funciona, pero estoy seguro de que lo puedo mejorar.", icon: Microscope },
  { t: "Respeto", d: "Por nuestro entorno, nuestros activos, nuestra gente y por nuestros recursos naturales.", icon: Leaf },
];

function NosotrosPage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-bark text-white">
        <div className="absolute inset-0 opacity-40">
          <img src={leafImg} alt="" className="h-full w-full object-cover" width={943} height={1100} loading="eager" fetchPriority="high" decoding="async" />
          <div className="absolute inset-0 bg-gradient-to-r from-bark via-bark/80 to-transparent" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
          <OrganicTag tone="dark">Quiénes somos</OrganicTag>
          <h1 className="mt-6 max-w-4xl font-display text-5xl font-extrabold leading-tight sm:text-6xl">
            Devolvemos el equilibrio a la naturaleza <span className="text-[color:var(--leaf-soft)]">de forma nativa.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/90">
            Entendemos la interacción de la vida por debajo y por encima del suelo, por lo que nos
            unimos con los mejores centros de investigación para desarrollar tecnologías que nos
            permiten producir más y mejores alimentos.
          </p>
        </div>
      </section>

      <section className="defer-paint bg-background py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <SectionHeading
              eyebrow="Nuestra esencia"
              title="Ciencia biológica al servicio del productor."
              description="Tomamos lo mejor de la naturaleza para incrementar a nivel mundial la productividad de los cultivos y controlar de manera sustentable los problemas de hongos, bacterias, insectos y nematodos. Hoy también incursionamos en los sectores pecuario y acuícola."
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-border bg-cream p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-leaf-deep">Misión</div>
              <p className="mt-3 font-display text-xl font-bold text-bark">Devolver el equilibrio a la naturaleza de forma nativa.</p>
            </div>
            <div className="rounded-3xl border border-border bg-cream p-6">
              <div className="text-xs font-semibold uppercase tracking-widest text-leaf-deep">Visión</div>
              <p className="mt-3 font-display text-xl font-bold text-bark">Desintoxicar el planeta.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="defer-paint surface-tint py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading eyebrow="Nuestros valores" title="Seis principios que sostienen todo lo que hacemos." />
          <Reveal className="reveal-group mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v) => (
              <div key={v.t} className="border border-border bg-white p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-leaf hover:shadow-xl [border-radius:8px_44px_8px_44px]">
                <div className="grid h-12 w-12 place-items-center bg-leaf-soft text-leaf-deep [border-radius:8px_20px_8px_20px]">
                  <v.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-bark">{v.t}</h3>
                <p className="mt-2 text-sm text-earth">{v.d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="defer-paint bg-background py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
          <img src={labImg} alt="Investigación y desarrollo de bioinsumos en laboratorio" className="scroll-parallax-soft aspect-[4/3] w-full object-cover shadow-2xl [border-radius:1rem_3.5rem_1rem_3.5rem]" loading="lazy" />
          <div>
            <SectionHeading eyebrow="Grupo Novigo Natura" title="Un consorcio con presencia internacional." />
            <Reveal className="reveal-group mt-8 space-y-3">
              {[
                ["Guatemala", "Sede corporativa · Ciudad San Cristóbal, zona 8 de Mixco"],
                ["México", "Operación y distribución"],
                ["Chile", "I+D microbiológica"],
              ].map(([c, d]) => (
                <div key={c} className="flex items-center justify-between border-l-[3px] border-leaf/50 bg-cream p-5 transition-all duration-500 hover:-translate-y-1 hover:border-leaf hover:shadow-lg [border-radius:2px_24px_2px_24px]">
                  <div>
                    <div className="font-display text-lg font-bold text-bark">{c}</div>
                    <div className="text-sm text-earth">{d}</div>
                  </div>
                  <Globe2 className="h-5 w-5 text-leaf-deep" />
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="defer-paint surface-tint py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading eyebrow="Certificaciones y registros" title="Cumplimiento y respaldo técnico." />
          <Reveal className="reveal-group mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {[
              "Registros MAGA Guatemala",
              "Registros SENASA / SENASICA",
              "Insumos para agricultura orgánica",
              "ISO 9001 (proceso)",
              "OMRI compatible (selectos)",
              "Trazabilidad de lote",
              "Buenas Prácticas de Manufactura",
              "Alianzas de investigación",
            ].map((c) => (
              <div key={c} className="border border-border bg-white p-5 transition-all duration-500 hover:-translate-y-1.5 hover:border-leaf hover:shadow-xl [border-radius:4px_28px_4px_28px]">
                <Award className="h-5 w-5 text-leaf-deep" />
                <p className="mt-3 text-sm font-semibold text-bark">{c}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
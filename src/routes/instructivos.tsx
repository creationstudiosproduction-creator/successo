import { createFileRoute } from "@tanstack/react-router";
import { Droplets, HardHat, FlaskConical, SprayCan } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { pageHead, breadcrumbJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/instructivos")({
  head: () => ({
    ...pageHead({
      title: "Instructivos de aplicación de bioinsumos | Successo",
      description:
        "Guías Successo paso a paso: lavado de equipo, uso de EPP, preparación de mezclas, orden de llenado y aplicación correcta de bioinsumos en campo.",
      path: "/instructivos",
    }),
    scripts: [
      breadcrumbJsonLd([
        { name: "Inicio", path: "/" },
        { name: "Instructivos", path: "/instructivos" },
      ]),
    ],
  }),
  component: InstructivosPage,
});

const guides = [
  {
    icon: Droplets,
    title: "Lavado correcto y uso de equipo de aplicación",
    body: [
      "Enjuaga el tanque tres veces con agua limpia antes de cargar el bioinsumo.",
      "Revisa boquillas y filtros; una boquilla desgastada aumenta el volumen aplicado hasta 30%.",
      "Al finalizar, realiza un triple enjuague y disposición segura del agua residual.",
    ],
  },
  {
    icon: HardHat,
    title: "Equipo de protección personal",
    body: [
      "Overol impermeable, botas de hule, guantes de nitrilo y protección facial.",
      "Nuestros bioinsumos son de baja toxicidad, pero el EPP protege del sol y del contacto continuo.",
      "Cambia y lava tu EPP al terminar cada jornada.",
    ],
  },
  {
    icon: FlaskConical,
    title: "Cómo preparar las mezclas correctas",
    body: [
      "Pre-diluye siempre en un recipiente aparte con agua a temperatura ambiente.",
      "Sigue el orden: correctores → coadyuvantes → bioinsumo → fertilizantes foliares.",
      "Aplica dentro de las 4 horas siguientes para conservar la viabilidad microbiana.",
    ],
  },
  {
    icon: SprayCan,
    title: "Cómo aplicar los productos correctamente",
    body: [
      "Aplica en horas frescas (antes de las 10 am o después de las 4 pm).",
      "Busca cobertura completa: envés y haz de la hoja, tronco y suelo cuando aplique.",
      "Repite el ciclo según la etapa fenológica y la presión de la plaga o enfermedad.",
    ],
  },
];

function InstructivosPage() {
  return (
    <div>
      <section className="defer-paint surface-tint py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading as="h1"
            eyebrow="Buenas prácticas"
            title="Guías Successo para aplicar con seguridad y máxima eficacia."
            description="Cuatro instructivos claves que todo equipo de campo debería dominar antes de aplicar bioinsumos microbiológicos."
          />
        </div>
      </section>
      <section className="defer-paint bg-background py-12">
        <Reveal className="reveal-group mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-10">
          {guides.map((g, i) => (
            <div key={g.title} className="border border-border bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-leaf hover:shadow-xl [border-radius:8px_44px_8px_44px]">
              <div className="flex items-center gap-4">
                <div className="grid h-12 w-12 place-items-center bg-leaf-soft text-leaf-deep [border-radius:8px_20px_8px_20px]">
                  <g.icon className="h-6 w-6" />
                </div>
                <div className="text-xs font-semibold uppercase tracking-widest text-leaf-deep">
                  Instructivo 0{i + 1}
                </div>
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-bark">{g.title}</h3>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-earth">
                {g.body.map((line) => (
                  <li key={line} className="flex gap-3">
                    <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-leaf" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </section>
    </div>
  );
}
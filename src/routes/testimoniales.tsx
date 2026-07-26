import { createFileRoute } from "@tanstack/react-router";
import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { pageHead, breadcrumbJsonLd } from "@/lib/seo";

export const Route = createFileRoute("/testimoniales")({
  head: () => ({
    ...pageHead({
      title: "Testimonios de productores | Agroindustrias Successo",
      description:
        "Resultados reales con bioinsumos Successo en café, banano, aguacate, melón y hortalizas: productores comparten su experiencia en campo.",
      path: "/testimoniales",
    }),
    scripts: [
      breadcrumbJsonLd([
        { name: "Inicio", path: "/" },
        { name: "Testimonios", path: "/testimoniales" },
      ]),
    ],
  }),
  component: TestimonialsPage,
});

const items = [
  {
    crop: "Banano · Guatemala",
    quote:
      "Con Metaveria y BioBTBP redujimos la población de tortuguilla y mantuvimos limpio el racimo sin recurrir a químicos duros.",
    author: "Jefe técnico, finca bananera",
  },
  {
    crop: "Café · Alta Verapaz",
    quote:
      "Royano nos ayudó a controlar la roya en un año de alta presión, y Chrisanto se notó en la floración de la siguiente cosecha.",
    author: "Productor de café de altura",
  },
  {
    crop: "Melón · Zacapa",
    quote:
      "Incorporar el programa Successo nos permitió cumplir con residualidad cero para exportación.",
    author: "Coordinador agrícola",
  },
  {
    crop: "Aguacate · Escuintla",
    quote:
      "El manejo de barrenador con Metaveria y trampas Novitrap cambió por completo nuestro % de fruta sana.",
    author: "Gerente de producción",
  },
];

function TestimonialsPage() {
  return (
    <div>
      <section className="defer-paint bg-background py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading as="h1"
            eyebrow="Testimonios"
            title="La voz de los productores que ya trabajan con nosotros."
            description="Casos reales seleccionados de nuestros boletines técnicos por cultivo."
          />
        </div>
      </section>
      <section className="defer-paint surface-tint pb-14">
        <Reveal className="reveal-group mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-10">
          {items.map((t) => (
            <figure key={t.crop} className="border border-border bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-leaf hover:shadow-xl [border-radius:8px_44px_8px_44px]">
              <Quote className="h-8 w-8 text-leaf" />
              <blockquote className="mt-4 font-display text-xl leading-relaxed text-bark">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <div className="text-xs font-semibold uppercase tracking-widest text-leaf-deep">{t.crop}</div>
                <div className="mt-1 text-sm text-earth">{t.author}</div>
              </figcaption>
            </figure>
          ))}
        </Reveal>
      </section>
    </div>
  );
}
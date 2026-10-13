import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, Check, Droplets, FlaskConical, Plus, ShieldCheck } from "lucide-react";
import campaign from "@/assets/pack-suelo-sano-768.webp.asset.json";
import campaignSmall from "@/assets/pack-suelo-sano-480.webp.asset.json";
import { PackWhatsApp } from "@/components/PackWhatsApp";
import { pageHead, jsonLd } from "@/lib/seo";

const faqs = [
  { question: "¿Qué incluye el Pack Suelo Sano?", answer: "Incluye NOVICOR 100 SP de 5 kg y PENETRI 100 SL de 1 L. NOVICOR ayuda a corregir la dureza del agua y el pH de la mezcla; PENETRI favorece la cobertura, humectación y penetración de las aplicaciones." },
  { question: "¿Cuánto cuesta el pack?", answer: "El pack cuesta Q450. Por separado, NOVICOR cuesta Q350 y PENETRI Q150: Q500 en total. Ahorras Q50 con el pack. Consulta impuestos, disponibilidad, vigencia y condiciones de entrega con nuestro equipo por WhatsApp." },
  { question: "¿Puedo utilizarlos con productos de otras marcas?", answer: "Pueden utilizarse junto con otros productos, incluidos los de otras marcas, respetando sus etiquetas y compatibilidades. PENETRI es compatible con la mayoría de agroquímicos; evita mezclarlo con productos muy ácidos o alcalinos. Para una mezcla concreta, consulta al equipo técnico." },
  { question: "¿NOVICOR y PENETRI deben mezclarse siempre entre sí?", answer: "Que formen parte del pack no significa que deban mezclarse entre sí en toda situación. Sigue las etiquetas y el orden de incorporación de cada producto. Compártenos qué productos, cultivo y método de aplicación utilizas para revisar tu caso." },
  { question: "¿Qué dosis debo utilizar?", answer: "La dosis de NOVICOR depende de la dureza del agua, medida en ppm de CaCO₃, y del volumen a preparar; conviene medirla antes de calcular. Para PENETRI, la ficha indica 50 a 100 ml por tonel de 200 L en aplicación foliar y 75 a 125 ml por tonel de 200 L en drench. Sigue siempre la etiqueta vigente y usa equipo de protección." },
  { question: "¿Cómo solicito el pack y confirmo la entrega?", answer: "Escríbenos al +502 2299 5800 desde cualquiera de los botones de esta página. El mensaje incluye el nombre, contenido y precio del pack. Nuestro equipo podrá confirmar disponibilidad, cobertura y costo de entrega; la solicitud no realiza un cobro automático." },
];

export const Route = createFileRoute("/pack-suelo-sano")({
  head: () => ({
    ...pageHead({ title: "Pack Suelo Sano · NOVICOR + PENETRI | Successo", description: "Solicita el Pack Suelo Sano por Q450: NOVICOR 100 SP de 5 kg + PENETRI 100 SL de 1 L. Ahorra Q50 y recibe orientación por WhatsApp de Successo.", path: "/pack-suelo-sano", image: campaign.url }),
    scripts: [jsonLd({ "@context": "https://schema.org", "@type": "Product", name: "Pack Suelo Sano", description: "NOVICOR 100 SP de 5 kg + PENETRI 100 SL de 1 L. Corrector de dureza del agua y pH más coadyuvante para cobertura, humectación y penetración.", brand: { "@type": "Brand", name: "Successo" }, offers: { "@type": "Offer", price: "450", priceCurrency: "GTQ" } })],
  }),
  component: PackPage,
});

function PackPage() {
  return <div className="pack-page">
    <section className="relative overflow-hidden bg-leaf-50">
      <div className="mx-auto max-w-7xl px-5 pt-8 pb-9 sm:px-8 sm:pt-12">
        <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-leaf-800"><span className="h-2 w-2 rounded-full bg-leaf-700" /> TECNOLOGÍA BIOPACK · SUCCESSO</div>
        <div className="grid items-center gap-7 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <h1 className="font-display text-5xl font-extrabold leading-[1.08] text-foreground sm:text-6xl">Pack<br /><span className="text-leaf-800">Suelo Sano.</span></h1>
            <p className="mt-5 max-w-lg text-xl font-semibold leading-snug text-foreground">Una mejor aplicación comienza con una mezcla bien preparada.</p>
            <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">Prepara el agua con NOVICOR y mejora la cobertura con PENETRI. Dos funciones distintas, un solo pack Successo.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-leaf-200 py-4 text-sm font-semibold text-leaf-900"><span>NOVICOR · 5 kg</span><Plus className="h-4 w-4" /><span>PENETRI · 1 L</span></div>
            <div className="mt-5 flex flex-wrap items-end gap-4"><span className="font-display text-6xl font-extrabold leading-none text-foreground">Q450</span><div className="pb-1"><p className="text-sm text-muted-foreground">Por separado <s>Q500</s></p><p className="font-semibold text-leaf-800">Ahorras Q50</p></div></div>
            <div className="mt-6"><PackWhatsApp placement="hero" /></div>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-muted-foreground">Disponibilidad, impuestos, vigencia y condiciones de entrega a confirmar por WhatsApp.</p>
          </div>
          <picture className="block">
            <source media="(max-width: 520px)" srcSet={campaignSmall.url} />
            <img src={campaign.url} alt="Campaña Pack Suelo Sano de Successo con NOVICOR y PENETRI junto a un productor" width={768} height={768} fetchPriority="high" loading="eager" decoding="async" className="mx-auto h-auto w-full max-w-[640px] object-contain" />
          </picture>
        </div>
      </div>
      <div className="border-t border-leaf-200"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm text-leaf-900 sm:px-8"><span className="inline-flex items-center gap-2"><ShieldCheck className="h-5 w-5" /> Orientación técnica de Successo</span><span className="inline-flex items-center gap-2">Conoce lo que incluye <ArrowDown className="h-4 w-4" /></span></div></div>
    </section>

    <section className="bg-background px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold text-leaf-800">DOS PRODUCTOS. DOS FUNCIONES.</p>
        <h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold leading-tight sm:text-4xl">El agua y la cobertura también importan.</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <article className="border-t-2 border-leaf-700 pt-6"><div className="flex items-start justify-between gap-4"><div><p className="text-sm font-semibold text-leaf-800">01 / PREPARA EL AGUA</p><h3 className="mt-2 font-display text-2xl font-extrabold">NOVICOR 100 SP</h3></div><FlaskConical className="h-9 w-9 text-leaf-800" /></div><p className="mt-4 leading-relaxed text-muted-foreground">Corrector de dureza del agua y pH. Favorece la estabilidad de agroquímicos y agrobiológicos en mezclas compatibles.</p><ul className="mt-5 space-y-3">{["Presentación incluida: 5 kg", "Buferiza la mezcla a pH 4, según la ficha", "Apto para agricultura orgánica y convencional"].map(x => <li key={x} className="flex gap-3 text-sm"><Check className="h-5 w-5 shrink-0 text-leaf-800" />{x}</li>)}</ul><p className="mt-5 text-xs leading-relaxed text-muted-foreground">La dosis depende de la dureza del agua. Respeta el pH y las indicaciones de los demás productos de la mezcla.</p></article>
          <article className="border-t-2 border-moss pt-6"><div className="flex items-start justify-between gap-4"><div><p className="text-sm font-semibold text-leaf-800">02 / MEJORA LA COBERTURA</p><h3 className="mt-2 font-display text-2xl font-extrabold">PENETRI 100 SL</h3></div><Droplets className="h-9 w-9 text-moss" /></div><p className="mt-4 leading-relaxed text-muted-foreground">Adherente, dispersante, penetrante y humectante siliconado. Reduce la tensión superficial y mejora el mojado del área aplicada.</p><ul className="mt-5 space-y-3">{["Presentación incluida: 1 L", "Favorece una película uniforme sobre la hoja", "Mejora el contacto de las gotas y la penetración"].map(x => <li key={x} className="flex gap-3 text-sm"><Check className="h-5 w-5 shrink-0 text-leaf-800" />{x}</li>)}</ul><p className="mt-5 text-xs leading-relaxed text-muted-foreground">Utiliza las dosis recomendadas y evita mezclas muy ácidas o alcalinas. No implica compatibilidad con todos los productos.</p></article>
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-y border-border py-5 sm:flex-row sm:items-center"><p className="max-w-xl text-muted-foreground">¿Qué cultivo y método de aplicación utilizas? Nuestro equipo puede orientarte según las fichas vigentes.</p><PackWhatsApp placement="products" compact /></div>
      </div>
    </section>

    <section className="bg-leaf-50 px-5 py-10 sm:px-8"><div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-sm font-semibold text-leaf-800">ANTES DE APLICAR</p><h2 className="mt-3 font-display text-3xl font-extrabold leading-tight">Resolvamos tus dudas.</h2><p className="mt-4 max-w-sm text-muted-foreground">Información clara para preparar tu solicitud y conversar con el equipo técnico.</p></div><div>{faqs.map(f => <details key={f.question} className="group border-b border-leaf-200 py-4"><summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-semibold focus-visible:outline-2 focus-visible:outline-ring">{f.question}<Plus className="mt-0.5 h-5 w-5 shrink-0 text-leaf-800 transition-transform group-open:rotate-45" /></summary><p className="mt-3 pr-6 text-sm leading-relaxed text-muted-foreground">{f.answer}</p></details>)}</div></div></section>

    <section className="bg-leaf-900 px-5 py-12 text-primary-foreground sm:px-8"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 md:flex-row md:items-center"><div><p className="text-sm font-semibold text-leaf-200">NOVICOR 5 kg + PENETRI 1 L</p><h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">Tu Pack Suelo Sano, por Q450.</h2><p className="mt-3 max-w-xl text-sm text-leaf-100">Confirma disponibilidad y entrega directamente con Successo.</p></div><div><PackWhatsApp placement="closing" /><p className="mt-3 text-center text-xs text-leaf-100">Atención por WhatsApp · +502 2299 5800</p></div></div></section>
  </div>;
}
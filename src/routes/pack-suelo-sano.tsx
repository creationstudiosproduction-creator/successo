import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  Check,
  CircleAlert,
  Droplets,
  FlaskConical,
  Gauge,
  Plus,
  ShieldCheck,
  Sprout,
  Target,
} from "lucide-react";
import packProducts from "@/assets/pack-products-cutout.webp";
import { CropSelector, PackWhatsApp } from "@/components/PackWhatsApp";
import { pageHead, jsonLd } from "@/lib/seo";

const faqs = [
  { question: "¿Este pack mejora directamente la fertilidad del suelo?", answer: "No sustituye un programa de fertilidad ni un análisis de suelo. El pack interviene en la preparación del agua y en la calidad de cobertura de aplicaciones compatibles, dos factores que pueden condicionar cómo se ejecuta una inversión agronómica." },
  { question: "¿Qué incluye el Pack Suelo Sano?", answer: "Incluye NOVICOR 100 SP de 5 kg y PENETRI 100 SL de 1 L. NOVICOR ayuda a corregir la dureza del agua y el pH de la mezcla; PENETRI favorece la cobertura, humectación y penetración de las aplicaciones." },
  { question: "¿Cuánto cuesta y cuál es el ahorro?", answer: "El pack cuesta Q450. Por separado, NOVICOR cuesta Q350 y PENETRI Q150: Q500 en total. El ahorro directo del pack es Q50. Impuestos, disponibilidad, vigencia y condiciones de entrega se confirman por WhatsApp." },
  { question: "¿Puedo utilizarlo con productos de otras marcas?", answer: "Cada mezcla debe revisarse según sus etiquetas y compatibilidades. PENETRI es compatible con la mayoría de agroquímicos, pero deben evitarse mezclas muy ácidas o alcalinas. Para una combinación concreta, consulta al equipo técnico." },
  { question: "¿NOVICOR y PENETRI deben mezclarse siempre entre sí?", answer: "No. Que formen parte del pack no significa que deban usarse juntos en toda situación. Sigue las etiquetas y el orden de incorporación de cada producto. Indícanos cultivo, productos y método de aplicación para revisar tu caso." },
  { question: "¿Qué dosis debo utilizar?", answer: "La dosis de NOVICOR depende de la dureza del agua, medida en ppm de CaCO₃, y del volumen a preparar. Para PENETRI, la ficha indica 50 a 100 ml por tonel de 200 L en aplicación foliar y 75 a 125 ml por tonel de 200 L en drench. Sigue siempre la etiqueta vigente y usa equipo de protección." },
  { question: "¿Cuánto tarda la entrega y cómo se paga?", answer: "El tiempo de entrega varía según la zona o el departamento y te lo confirmamos por WhatsApp. El pago puede hacerse por depósito o con tarjeta de crédito." },
  { question: "¿Cómo solicito orientación y confirmo la entrega?", answer: "Escríbenos al +502 2299 5800 desde cualquiera de los botones. El mensaje ya incluye el pack, su precio y el cultivo que elijas. El equipo confirmará disponibilidad y entrega; abrir la conversación no realiza un cobro." },
];

export const Route = createFileRoute("/pack-suelo-sano")({
  head: () => ({
    ...pageHead({
      title: "Pack Suelo Sano · Mejora la calidad de aplicación",
      description: "Prepara el agua y mejora la cobertura de tus aplicaciones con NOVICOR 100 SP + PENETRI 100 SL. Pack Q450 y orientación por WhatsApp.",
      path: "/pack-suelo-sano",
      type: "product",
    }),
    scripts: [
      jsonLd({ "@context": "https://schema.org", "@type": "Product", name: "Pack Suelo Sano", description: "NOVICOR 100 SP de 5 kg + PENETRI 100 SL de 1 L para preparar el agua y favorecer la cobertura de aplicaciones compatibles.", brand: { "@type": "Brand", name: "Successo" }, offers: { "@type": "Offer", price: "450", priceCurrency: "GTQ" } }),
    ],
  }),
  component: PackPage,
});

const painPoints = [
  { icon: Gauge, title: "Agua dura sin corregir", copy: "Las sales de calcio y magnesio pueden interferir con la preparación de ciertas mezclas." },
  { icon: FlaskConical, title: "pH fuera del rango esperado", copy: "Una mezcla mal acondicionada puede comprometer la estabilidad de productos sensibles." },
  { icon: Droplets, title: "Cobertura deficiente", copy: "Gotas que no humectan ni se distribuyen correctamente limitan el contacto con el área aplicada." },
];

function PackPage() {
  return <div className="pack-page">
    <section className="relative overflow-hidden bg-leaf-50">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-8 sm:px-8 sm:pt-12">
        <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-leaf-800"><span className="h-2 w-2 rounded-full bg-leaf-700" /> TECNOLOGÍA BIOPACK · SUCCESSO</div>
        <div className="grid items-center gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div>
            <p className="max-w-xl text-base font-bold uppercase text-leaf-800">Pack Suelo Sano · NOVICOR + PENETRI</p>
            <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold leading-[1.08] text-foreground sm:text-6xl">¿Aplicás y no ves resultados? <span className="text-leaf-800">Revisá tu agua.</span></h1>
            <ul className="mt-5 max-w-2xl space-y-2 text-lg leading-snug text-foreground">{["Corrige la dureza del agua", "Estabiliza el pH de la mezcla", "Mejor cobertura en la hoja"].map(x => <li key={x} className="flex gap-3 font-semibold"><Check className="mt-0.5 h-6 w-6 shrink-0 text-leaf-800" />{x}</li>)}</ul>
            <div className="mt-6"><CropSelector /></div>
            <div className="mt-5"><PackWhatsApp placement="hero" label="Escribinos por WhatsApp: más información" /></div>
            <p className="mt-3 max-w-xl text-sm font-semibold text-leaf-900">Escribinos tu cultivo y cómo aplicás: te orientamos sin costo.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-leaf-200 py-4 text-sm font-semibold text-leaf-900"><span>NOVICOR 100 SP · 5 kg</span><Plus className="h-4 w-4" /><span>PENETRI 100 SL · 1 L</span></div>
            <div className="mt-5 flex flex-wrap items-end gap-4"><span className="font-display text-5xl font-extrabold leading-none text-foreground sm:text-6xl">Q450</span><div className="pb-1"><p className="text-sm text-muted-foreground">Valor por separado <s>Q500</s></p><p className="font-semibold text-leaf-800">Ahorro inmediato de Q50</p></div></div>
            <p className="mt-3 max-w-xl text-xs leading-relaxed text-muted-foreground">Consulta sin compromiso. Disponibilidad, impuestos y vigencia se confirman por WhatsApp.</p>
          </div>
          <div className="relative mx-auto w-full max-w-[520px]">
            <img src={packProducts} alt="Pack Suelo Sano con PENETRI 100 SL de 1 L y NOVICOR 100 SP de 5 kg" width={755} height={850} fetchPriority="high" loading="eager" decoding="async" className="relative mx-auto h-auto w-full max-w-[350px] object-contain sm:max-w-[440px] lg:max-w-[500px]" />
          </div>
        </div>
      </div>
      <div className="border-t border-leaf-200"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-4 text-sm text-leaf-900 sm:px-8"><span className="inline-flex items-center gap-2"><ShieldCheck className="h-5 w-5" /> Orientación técnica de Successo</span><span className="inline-flex items-center gap-2">Entiende primero el problema <ArrowDown className="h-4 w-4" /></span></div></div>
    </section>

    <section className="bg-background px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl"><p className="text-sm font-semibold text-ember-deep">EL COSTO INVISIBLE DE UNA MEZCLA MAL PREPARADA</p><h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-5xl">Puedes elegir un buen producto y aun así limitar la calidad de la aplicación.</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">Cuando no se consideran las condiciones del agua ni el comportamiento de las gotas, parte del esfuerzo operativo queda expuesto a variables que sí pueden gestionarse.</p></div>
        <div className="mt-9 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
          {painPoints.map(({ icon: Icon, title, copy }) => <article key={title} className="bg-background p-6"><Icon className="h-8 w-8 text-ember-deep" /><h3 className="mt-5 text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy}</p></article>)}
        </div>
        <div className="mt-8 flex items-start gap-3 border-l-4 border-ember bg-ember-soft p-5"><CircleAlert className="mt-0.5 h-5 w-5 shrink-0 text-ember-deep" /><p className="text-sm leading-relaxed text-earth"><strong className="text-bark">El pack no reemplaza el diagnóstico del suelo.</strong> Ayuda a controlar dos variables de la aplicación: la preparación del agua y la cobertura.</p></div>
      </div>
    </section>

    <section className="bg-leaf-900 px-5 py-12 text-primary-foreground sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14"><div><p className="text-sm font-semibold text-leaf-200">UN PROCESO MÁS INTENCIONAL</p><h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-5xl">Prepara. Aplica. Aprovecha mejor cada decisión.</h2><p className="mt-5 leading-relaxed text-leaf-100">Dos productos con propósitos distintos para acompañar una aplicación técnicamente mejor preparada.</p></div><ol className="grid gap-4 sm:grid-cols-3">{[
          ["01", "Acondiciona", "NOVICOR corrige la dureza del agua y buferiza el pH según su ficha y la medición correspondiente."],
          ["02", "Mejora el mojado", "PENETRI reduce la tensión superficial y favorece cobertura, humectación y penetración."],
          ["03", "Consulta tu caso", "El equipo Successo orienta la revisión de cultivo, método y compatibilidad de la mezcla."],
        ].map(([n, title, copy]) => <li key={n} className="border-t border-leaf-600 pt-5"><span className="text-sm font-bold text-leaf-300">{n}</span><h3 className="mt-2 text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-relaxed text-leaf-100">{copy}</p></li>)}</ol></div>
      </div>
    </section>

    <section className="bg-background px-5 py-12 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl"><p className="text-sm font-semibold text-leaf-800">LA OFERTA, SIN LETRA PEQUEÑA</p><h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-5xl">Todo lo necesario para atender agua y cobertura en un solo pack.</h2></div>
        <div className="mt-9 grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-start">
          <div className="grid gap-6 md:grid-cols-2">
            <article className="border-t-2 border-leaf-700 pt-6"><FlaskConical className="h-9 w-9 text-leaf-800" /><p className="mt-5 text-sm font-semibold text-leaf-800">PREPARA EL AGUA</p><h3 className="mt-2 text-2xl font-extrabold">NOVICOR 100 SP · 5 kg</h3><p className="mt-4 leading-relaxed text-muted-foreground">Corrector de dureza del agua y pH. Favorece la estabilidad de agroquímicos y agrobiológicos en mezclas compatibles.</p><ul className="mt-5 space-y-3">{["Valor individual: Q350", "Buferiza la mezcla a pH 4, según la ficha", "Dosis definida por la dureza del agua"].map(x => <li key={x} className="flex gap-3 text-sm"><Check className="h-5 w-5 shrink-0 text-leaf-800" />{x}</li>)}</ul></article>
            <article className="border-t-2 border-moss pt-6"><Droplets className="h-9 w-9 text-moss" /><p className="mt-5 text-sm font-semibold text-leaf-800">MEJORA LA COBERTURA</p><h3 className="mt-2 text-2xl font-extrabold">PENETRI 100 SL · 1 L</h3><p className="mt-4 leading-relaxed text-muted-foreground">Adherente, dispersante, penetrante y humectante siliconado que mejora el mojado del área aplicada.</p><ul className="mt-5 space-y-3">{["Valor individual: Q150", "Favorece una película uniforme", "Dosis según método y etiqueta vigente"].map(x => <li key={x} className="flex gap-3 text-sm"><Check className="h-5 w-5 shrink-0 text-leaf-800" />{x}</li>)}</ul></article>
          </div>
          <aside className="rounded-lg border border-leaf-200 bg-leaf-50 p-6 sm:p-8"><p className="text-sm font-semibold text-leaf-800">VALOR DEL PACK</p><div className="mt-5 space-y-4 text-sm"><div className="flex justify-between gap-4"><span>NOVICOR 100 SP · 5 kg</span><span className="font-semibold">Q350</span></div><div className="flex justify-between gap-4"><span>PENETRI 100 SL · 1 L</span><span className="font-semibold">Q150</span></div><div className="flex justify-between gap-4 border-t border-leaf-200 pt-4 text-muted-foreground"><span>Valor por separado</span><s>Q500</s></div></div><div className="mt-6 border-y border-leaf-200 py-5"><p className="text-sm text-muted-foreground">Precio especial del pack</p><p className="mt-1 font-display text-5xl font-extrabold">Q450</p><p className="mt-2 font-semibold text-leaf-800">Ahorras Q50</p></div><div className="mt-6"><PackWhatsApp placement="offer" label="Solicitar el Pack Suelo Sano" /></div><p className="mt-3 text-xs leading-relaxed text-muted-foreground">Sin pago automático. Primero confirmamos disponibilidad y condiciones de entrega.</p><div className="mt-5 space-y-3 border-t border-leaf-200 pt-5 text-sm"><p><strong>Entrega:</strong> el tiempo varía según la zona o el departamento; te lo confirmamos por WhatsApp.</p><p><strong>Pago:</strong> por depósito o con tarjeta de crédito.</p></div></aside>
        </div>
      </div>
    </section>

    <section className="bg-leaf-50 px-5 py-12 sm:px-8 sm:py-16"><div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.7fr_1.3fr]"><div><Target className="h-9 w-9 text-leaf-800" /><p className="mt-5 text-sm font-semibold text-leaf-800">UNA DECISIÓN INFORMADA</p><h2 className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-4xl">¿Este pack es para tu operación?</h2><p className="mt-4 max-w-sm text-muted-foreground">Es una alternativa para productores y responsables de aplicación que buscan atender estas variables con orientación técnica.</p></div><div className="grid gap-3 sm:grid-cols-2">{["Quieres revisar la dureza y el pH del agua de aplicación.", "Buscas favorecer el mojado y la cobertura de las gotas.", "Prefieres consultar compatibilidad antes de preparar una mezcla.", "Valoras una solución concreta sin sustituir tu programa agronómico."].map(x => <div key={x} className="flex gap-3 border-b border-leaf-200 py-4"><Check className="h-5 w-5 shrink-0 text-leaf-800" /><p className="text-sm leading-relaxed">{x}</p></div>)}</div></div></section>

    <section className="bg-background px-5 py-12 sm:px-8 sm:py-16"><div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.75fr_1.25fr]"><div><Sprout className="h-9 w-9 text-leaf-800" /><p className="mt-5 text-sm font-semibold text-leaf-800">PREGUNTAS FRECUENTES</p><h2 className="mt-3 font-display text-3xl font-extrabold leading-tight">Decide con claridad antes de aplicar.</h2><p className="mt-4 max-w-sm text-muted-foreground">Información directa para conversar con nuestro equipo sobre tu operación.</p></div><div>{faqs.map(f => <details key={f.question} className="group border-b border-border py-4"><summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-semibold focus-visible:outline-2 focus-visible:outline-ring">{f.question}<Plus className="mt-0.5 h-5 w-5 shrink-0 text-leaf-800 transition-transform group-open:rotate-45" /></summary><p className="mt-3 pr-6 text-sm leading-relaxed text-muted-foreground">{f.answer}</p></details>)}</div></div></section>

    <section className="bg-leaf-900 px-5 py-12 text-primary-foreground sm:px-8 sm:py-16"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-7 md:flex-row md:items-center"><div><p className="text-sm font-semibold text-leaf-200">NOVICOR 5 kg + PENETRI 1 L · Q450</p><h2 className="mt-3 max-w-2xl font-display text-3xl font-extrabold sm:text-5xl">Una aplicación mejor preparada comienza con una consulta.</h2><p className="mt-4 max-w-xl text-leaf-100">Escribinos tu cultivo y cómo aplicás: te orientamos sin costo. Revisamos contigo disponibilidad, entrega y pago.</p></div><div className="shrink-0"><div className="mb-5"><CropSelector tone="dark" /></div><PackWhatsApp placement="closing" label="Consultar mi aplicación por WhatsApp" /><p className="mt-3 text-center text-xs text-leaf-100">Atención directa · +502 2299 5800</p></div></div></section>
  </div>;
}
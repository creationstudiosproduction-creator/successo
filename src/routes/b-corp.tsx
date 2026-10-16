import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Leaf, Users, Sprout, ShieldCheck, FlaskConical, Globe } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { OrganicTag } from "@/components/OrganicTag";
import { pageHead, breadcrumbJsonLd } from "@/lib/seo";
import certification from "@/assets/bcorp-certificacion.webp.asset.json";
import team from "@/assets/bcorp-equipo.webp.asset.json";
import training from "@/assets/bcorp-formacion.webp.asset.json";
import roots from "@/assets/revision-raices.webp.asset.json";

export const Route = createFileRoute("/b-corp")({
  head: () => ({
    ...pageHead({ title: "Successo Empresa B | Ciencia, propósito e impacto", description: "Conoce el compromiso de Successo como Empresa B: biotecnología, agricultura sostenible, personas, transparencia y mejora continua.", path: "/b-corp", image: certification.url }),
    scripts: [breadcrumbJsonLd([{ name: "Inicio", path: "/" }, { name: "Empresa B", path: "/b-corp" }])],
  }),
  component: EmpresaBPage,
});

const standards = ["Acción climática y gestión ambiental", "Derechos humanos en la cadena de valor", "Equidad, diversidad e inclusión", "Gobernanza responsable y propósito empresarial", "Impacto social medible", "Sostenibilidad de la cadena de suministro", "Transparencia y responsabilidad corporativa"];
const impacts = [
  { icon: Leaf, title: "Medio ambiente y acción climática", text: "Promovemos soluciones biológicas que contribuyen a reducir la dependencia de insumos sintéticos, mejorar la salud del suelo y fortalecer la resiliencia de los sistemas agrícolas.", detail: "Nuestro enfoque biotecnológico busca generar productividad agrícola mientras protege los ecosistemas y los recursos naturales." },
  { icon: Sprout, title: "Agricultura sostenible y cadena de valor", text: "Trabajamos junto a agricultores, distribuidores y aliados técnicos para promover prácticas agrícolas más responsables y sostenibles.", detail: "El impacto de nuestras soluciones se extiende más allá del producto, contribuyendo a sistemas productivos más resilientes y conscientes." },
  { icon: Users, title: "Personas y cultura organizacional", text: "Fomentamos un entorno de trabajo basado en la colaboración, el aprendizaje continuo y el propósito compartido.", detail: "Creemos que la innovación científica ocurre cuando las personas trabajan en un ambiente que promueve el bienestar, la ética y la responsabilidad." },
  { icon: ShieldCheck, title: "Gobernanza y transparencia", text: "Integramos el propósito en la toma de decisiones empresariales, promoviendo prácticas de gobernanza responsables y una cultura de mejora continua.", detail: "La certificación B-Corp fortalece nuestro compromiso con la transparencia, la rendición de cuentas y el impacto medible." },
  { icon: FlaskConical, title: "Clientes e innovación responsable", text: "Nuestros productos están diseñados para generar valor económico y ambiental al mismo tiempo, ayudando a productores agrícolas a adoptar soluciones más sostenibles sin comprometer la productividad.", detail: "La innovación responsable es un pilar de nuestra estrategia." },
];

function EmpresaBPage() {
  return <div className="bg-background">
    <section className="relative isolate min-h-[620px] overflow-hidden">
      <img src={certification.url} alt="Equipo de Successo con sus certificados de Empresa B" width={1440} height={1000} fetchPriority="high" loading="eager" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-t from-bark via-bark/60 to-bark/10" />
      <div className="relative mx-auto flex min-h-[620px] max-w-7xl flex-col justify-end px-4 py-12 sm:px-6 lg:px-10">
        <OrganicTag tone="dark">Successo · Empresa B</OrganicTag>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight text-primary-foreground sm:text-5xl">Ser Empresa B: ciencia, propósito e impacto</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-primary-foreground">En Successo utilizamos la biotecnología para impulsar una agricultura más sostenible, integrando el impacto social y ambiental en cada decisión.</p>
        <a href="https://www.sistemab.org" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex w-fit items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-leaf-deep">Conocer el movimiento B-Corp <ArrowUpRight className="h-4 w-4" /></a>
      </div>
    </section>

    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1fr_1.4fr] lg:px-10">
      <Reveal><OrganicTag>El movimiento B-Corp</OrganicTag><h2 className="mt-4 font-display text-3xl font-bold text-foreground">Negocios como fuerza para el bien</h2></Reveal>
      <Reveal className="space-y-4 leading-relaxed text-muted-foreground">
        <p>Las Empresas B forman parte de un movimiento global que redefine el rol de la empresa en la sociedad. A través de estándares rigurosos de desempeño social, ambiental y de gobernanza, B Lab promueve un modelo económico más inclusivo, regenerativo y transparente.</p>
        <p>Ser una Empresa B significa medir el impacto de manera integral, mejorar continuamente y asumir responsabilidad por las decisiones que afectan a colaboradores, clientes, comunidades y el medio ambiente.</p>
        <p>Para Successo, esta certificación valida algo que ha sido parte de nuestra visión desde el inicio: la innovación científica debe generar valor económico mientras contribuye al bienestar de las personas y del planeta.</p>
      </Reveal>
    </section>

    <section className="bg-leaf-soft py-12">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
        <Reveal><OrganicTag>Los estándares B y su evolución</OrganicTag><h2 className="mt-4 font-display text-3xl font-bold text-foreground">Midiendo lo que realmente importa</h2><p className="mt-4 leading-relaxed text-muted-foreground">Los estándares B evalúan el impacto empresarial de manera integral y continúan evolucionando para responder a los desafíos globales actuales.</p><p className="mt-4 leading-relaxed text-muted-foreground">Además de las áreas tradicionales de evaluación —gobernanza, trabajadores, comunidad, medio ambiente y clientes— la nueva generación de estándares profundiza en temas críticos.</p><p className="mt-4 leading-relaxed text-muted-foreground">La certificación B-Corp es otorgada por B Lab, una organización independiente que verifica el cumplimiento de estos estándares mediante un proceso riguroso de evaluación y recertificación periódica.</p></Reveal>
        <div>{standards.map((item, i) => <Reveal key={item} delay={i * 40} className="flex items-start gap-4 border-b border-border py-4"><span className="font-display text-sm font-bold text-leaf-deep">0{i + 1}</span><p className="font-semibold text-foreground">{item}</p></Reveal>)}<p className="mt-4 text-sm leading-relaxed text-muted-foreground">Este enfoque reconoce que el impacto empresarial es multidimensional y requiere compromiso constante, innovación y mejora continua.</p></div>
      </div>
    </section>

    <section className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-10">
      <Reveal><img src={roots.url} alt="Manos sosteniendo una plántula con su sistema de raíces y suelo" width={1440} height={1000} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-lg object-cover" /></Reveal>
      <Reveal><OrganicTag>Successo como Empresa B</OrganicTag><h2 className="mt-4 font-display text-3xl font-bold text-foreground">Biotecnología con propósito</h2><div className="mt-4 space-y-4 leading-relaxed text-muted-foreground"><p>Successo es una empresa de biotecnología aplicada a la agricultura que desarrolla soluciones biológicas basadas en microorganismos benéficos para mejorar la productividad agrícola de manera sostenible.</p><p>Nuestro trabajo conecta la ciencia, la naturaleza y la producción de alimentos, generando impacto en múltiples dimensiones evaluadas por los estándares B.</p><p>Ser Empresa B no es un componente adicional de nuestra operación; es una forma de estructurar cómo investigamos, producimos, colaboramos y crecemos.</p></div></Reveal>
    </section>

    <section className="bg-secondary py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10"><OrganicTag>Nuestro impacto</OrganicTag><h2 className="mt-4 font-display text-3xl font-bold text-foreground">Un propósito que se vive en cada decisión</h2><div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">{impacts.map(({ icon: Icon, title, text, detail }, i) => <Reveal key={title} delay={i * 50} className="border-t border-border pt-5"><Icon className="h-7 w-7 text-leaf-deep" /><h3 className="mt-3 font-display text-xl font-bold text-foreground">{title}</h3><p className="mt-3 leading-relaxed text-muted-foreground">{text}</p><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p></Reveal>)}</div></div>
    </section>

    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-10">
      <Reveal className="max-w-3xl"><OrganicTag>Nuestro compromiso</OrganicTag><h2 className="mt-4 font-display text-3xl font-bold text-foreground">El impacto positivo es un proceso continuo</h2><p className="mt-4 leading-relaxed text-muted-foreground">Ser una Empresa B significa entender que el impacto positivo no es un destino, sino un proceso continuo.</p><p className="mt-4 leading-relaxed text-muted-foreground">En Successo asumimos este compromiso como parte de nuestra identidad empresarial y científica. Nos impulsa a mejorar constantemente, innovar con responsabilidad y contribuir a una agricultura más sostenible para las próximas generaciones.</p><p className="mt-4 leading-relaxed text-muted-foreground">Creemos que la biotecnología puede ser una herramienta poderosa para construir sistemas productivos más equilibrados, resilientes y conscientes.</p></Reveal>
      <h2 className="mt-10 font-display text-3xl font-bold text-foreground">Así vivimos ser una Empresa B</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2"><Reveal><figure><img src={team.url} alt="Equipo Successo reunido celebrando su compromiso como Empresa B" width={1440} height={1000} className="aspect-[4/3] w-full rounded-lg object-cover" loading="lazy" decoding="async" /><figcaption className="mt-3 text-sm text-muted-foreground">Un equipo unido por la ciencia y el propósito.</figcaption></figure></Reveal><Reveal delay={80}><figure><img src={training.url} alt="Colaboradores de Successo durante una sesión de formación" width={1440} height={1000} className="aspect-[4/3] w-full rounded-lg object-cover" loading="lazy" decoding="async" /><figcaption className="mt-3 text-sm text-muted-foreground">Aprendizaje continuo e innovación responsable.</figcaption></figure></Reveal></div>
      <a href="https://www.sistemab.org" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 font-semibold text-leaf-deep hover:underline"><Globe className="h-5 w-5" /> Conocer el movimiento B-Corp <ArrowUpRight className="h-4 w-4" /></a>
    </section>

    <section className="bg-bark py-12">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-10">
        <Reveal>
          <OrganicTag tone="dark">Video institucional</OrganicTag>
          <h2 className="mt-4 font-display text-3xl font-bold text-primary-foreground">Successo, Empresa B certificada</h2>
          <p className="mt-4 max-w-lg leading-relaxed text-primary-foreground/80">Mira cómo vivimos nuestro compromiso con las personas, el planeta y la agricultura sostenible, directamente desde nuestro equipo.</p>
          <a href="https://www.sistemab.org" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 font-semibold text-leaf-soft hover:underline"><Globe className="h-5 w-5" /> Conocer el movimiento B-Corp <ArrowUpRight className="h-4 w-4" /></a>
        </Reveal>
        <Reveal delay={80} className="flex justify-center">
          <div className="w-full max-w-[320px] overflow-hidden rounded-2xl border border-primary-foreground/15 shadow-2xl">
            <iframe
              src="https://www.youtube-nocookie.com/embed/9aGc0VYjVEA?rel=0"
              title="Video institucional: Successo, Empresa B certificada"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="aspect-[9/16] w-full"
            />
          </div>
        </Reveal>
      </div>
    </section>
  </div>;
}
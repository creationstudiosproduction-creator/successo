import { useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  Beaker,
  CalendarClock,
  CheckCircle2,
  Clock,
  Droplets,
  FlaskConical,
  Leaf,
  Package,
  ShieldCheck,
  Sprout,
  Wrench,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { datasheetNote, type Datasheet } from "@/data/datasheets";

/** Observa una sola vez la entrada en pantalla. */
function useInView<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, inView };
}

function CompositionBars({ sheet }: { sheet: Datasheet }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const max = Math.max(...sheet.composition.map((c) => c.percent));

  return (
    <div ref={ref} className="space-y-5">
      {sheet.composition.map((row, i) => (
        <div key={row.name}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <span className="text-sm font-semibold italic leading-snug text-bark">{row.name}</span>
            <span className="font-display text-lg font-extrabold tabular-nums text-leaf-deep">
              {row.percent.toLocaleString("es-GT", { minimumFractionDigits: 2 })}
              <span className="ml-1 text-[0.7rem] font-semibold uppercase tracking-wider text-earth">
                {sheet.compositionUnit}
              </span>
            </span>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-leaf-soft/70">
            <div
              className="h-full rounded-full bg-gradient-to-r from-leaf to-leaf-deep transition-[width] duration-1000 ease-out motion-reduce:transition-none"
              style={{
                width: inView ? `${Math.max(8, (row.percent / max) * 100)}%` : "0%",
                transitionDelay: `${i * 110}ms`,
              }}
            />
          </div>
          {row.cfu && (
            <div className="mt-1.5 text-xs font-medium text-earth">{row.cfu}</div>
          )}
        </div>
      ))}
    </div>
  );
}

function Panel({
  title,
  icon: Icon,
  children,
  className = "",
  delay = 0,
}: {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <Reveal
      delay={delay}
      className={`relative overflow-hidden border border-border bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-lg sm:p-8 [border-radius:1rem_2.25rem_1rem_2.25rem] ${className}`}
    >
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-leaf-soft text-leaf-deep">
          <Icon className="h-5 w-5" />
        </span>
        <h3 className="font-display text-lg font-bold uppercase tracking-wide text-bark">{title}</h3>
      </div>
      <div className="mt-5">{children}</div>
    </Reveal>
  );
}

function Fact({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="group flex gap-3 rounded-2xl border border-border bg-white p-4 transition-colors hover:border-leaf/60">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-leaf-soft text-leaf-deep transition-transform duration-300 group-hover:scale-110">
        <Icon className="h-4 w-4" />
      </span>
      <div>
        <div className="text-[0.7rem] font-semibold uppercase tracking-wider text-leaf-deep">{label}</div>
        <div className="mt-1 text-sm leading-relaxed text-bark">{value}</div>
      </div>
    </div>
  );
}

export function ProductDatasheet({ sheet, name }: { sheet: Datasheet; name: string }) {
  const cols = sheet.doseColumns;

  return (
    <section className="defer-paint surface-tint py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="max-w-3xl">
          <div className="text-xs font-semibold uppercase tracking-widest text-leaf-deep">Ficha técnica</div>
          <h2 className="mt-2 font-display text-3xl font-bold text-bark sm:text-4xl">
            {name} a detalle
          </h2>
          <p className="mt-3 text-base leading-relaxed text-earth">{sheet.headline}</p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Panel title={sheet.compositionTitle} icon={FlaskConical}>
            <CompositionBars sheet={sheet} />
          </Panel>

          <div className="grid grid-cols-1 gap-5">
            {sheet.mechanism && (
              <Panel title="Modo y mecanismo de acción" icon={Beaker} delay={80}>
                <p className="text-sm leading-relaxed text-bark">{sheet.mechanism}</p>
              </Panel>
            )}
            <Panel title="Beneficios" icon={Sprout} delay={140}>
              <ul className="space-y-3">
                {sheet.benefits.map((b, i) => (
                  <Reveal
                    as="li"
                    key={b}
                    delay={i * 70}
                    variant="left"
                    className="flex gap-3 text-sm leading-relaxed text-bark"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-leaf" />
                    <span>{b}</span>
                  </Reveal>
                ))}
              </ul>
            </Panel>
          </div>
        </div>

        <Reveal className="mt-5 overflow-hidden border border-border bg-white shadow-sm [border-radius:1rem_2.25rem_1rem_2.25rem]">
          <div className="flex items-center gap-3 border-b border-border bg-leaf-soft/40 px-6 py-5 sm:px-8">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-leaf-deep">
              <Leaf className="h-5 w-5" />
            </span>
            <h3 className="font-display text-lg font-bold uppercase tracking-wide text-bark">
              Dosis y usos autorizados
            </h3>
          </div>

          {/* Tabla en pantallas medianas y grandes */}
          <div className="hidden md:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-white">
                  <th className="w-[40%] px-6 py-4 text-xs font-semibold uppercase tracking-wider text-leaf-deep sm:px-8">
                    {cols.crops}
                  </th>
                  {cols.target && (
                    <th className="px-4 py-4 text-xs font-semibold uppercase tracking-wider text-leaf-deep">
                      {cols.target}
                    </th>
                  )}
                  <th className="px-4 py-4 text-xs font-semibold uppercase tracking-wider text-leaf-deep">
                    {cols.dose}
                  </th>
                  {cols.frequency && (
                    <th className="px-4 py-4 pr-6 text-xs font-semibold uppercase tracking-wider text-leaf-deep sm:pr-8">
                      {cols.frequency}
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {sheet.doses.map((d, i) => (
                  <tr
                    key={`${d.crops}-${i}`}
                    className="border-t border-border align-top transition-colors hover:bg-leaf-soft/30"
                  >
                    <td className="px-6 py-5 text-sm leading-relaxed text-bark sm:px-8">{d.crops}</td>
                    {cols.target && (
                      <td className="px-4 py-5 text-sm italic leading-relaxed text-earth">{d.target}</td>
                    )}
                    <td className="px-4 py-5 text-sm font-semibold leading-relaxed text-leaf-deep">{d.dose}</td>
                    {cols.frequency && (
                      <td className="px-4 py-5 pr-6 text-sm leading-relaxed text-bark sm:pr-8">{d.frequency}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Tarjetas en móvil */}
          <div className="divide-y divide-border md:hidden">
            {sheet.doses.map((d, i) => (
              <Reveal key={`${d.crops}-m-${i}`} delay={i * 60} className="p-6">
                <div className="text-[0.7rem] font-semibold uppercase tracking-wider text-leaf-deep">
                  {cols.crops}
                </div>
                <p className="mt-1 text-sm leading-relaxed text-bark">{d.crops}</p>
                {d.target && (
                  <>
                    <div className="mt-4 text-[0.7rem] font-semibold uppercase tracking-wider text-leaf-deep">
                      {cols.target}
                    </div>
                    <p className="mt-1 text-sm italic leading-relaxed text-earth">{d.target}</p>
                  </>
                )}
                <div className="mt-4 rounded-2xl bg-leaf-soft/50 px-4 py-3">
                  <div className="text-[0.7rem] font-semibold uppercase tracking-wider text-leaf-deep">
                    {cols.dose}
                  </div>
                  <p className="mt-1 text-sm font-semibold leading-relaxed text-bark">{d.dose}</p>
                  {d.frequency && (
                    <p className="mt-2 text-sm leading-relaxed text-earth">{d.frequency}</p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </Reveal>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <Panel title="Forma de aplicación" icon={Droplets}>
            <p className="text-sm leading-relaxed text-bark">{sheet.applicationMethod}</p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {sheet.equipment && <Fact icon={Wrench} label="Equipo" value={sheet.equipment} />}
              {sheet.timing && <Fact icon={Clock} label="Momento de aplicación" value={sheet.timing} />}
            </div>
          </Panel>

          <Panel title="Seguridad y compatibilidad" icon={ShieldCheck} delay={80}>
            <div className="grid grid-cols-1 gap-3">
              {sheet.preHarvest && (
                <Fact icon={CalendarClock} label="Período de carencia" value={sheet.preHarvest} />
              )}
              {sheet.phytotoxicity && (
                <Fact icon={Leaf} label="Fitotoxicidad" value={sheet.phytotoxicity} />
              )}
              {sheet.compatibility && (
                <Fact icon={AlertTriangle} label="Incompatibilidad" value={sheet.compatibility} />
              )}
              {sheet.precautions && (
                <Fact icon={ShieldCheck} label="Precauciones de uso" value={sheet.precautions} />
              )}
              {sheet.presentations && (
                <Fact icon={Package} label="Presentaciones comerciales" value={sheet.presentations} />
              )}
            </div>
          </Panel>
        </div>

        <Reveal className="mt-6 text-xs leading-relaxed text-earth">{datasheetNote}</Reveal>
      </div>
    </section>
  );
}

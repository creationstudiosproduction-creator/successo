import { useScrollProgress } from "@/hooks/useScrollProgress";

/** Barra de progreso de lectura con el degradado de la escala verde. */
export function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] overflow-hidden">
      <div
        className="h-full origin-left bg-gradient-to-r from-leaf-700 via-leaf-400 to-ember"
        style={{ transform: `scaleX(${progress})`, transition: "transform 120ms linear" }}
      />
    </div>
  );
}
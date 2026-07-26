import type { ReactNode } from "react";

/**
 * Etiqueta orgánica: reemplaza las "burbujas" redondas por una hoja-etiqueta
 * asimétrica con tallo y semilla latiendo.
 */
export function OrganicTag({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: "light" | "dark" | "solid";
  className?: string;
}) {
  const tones = {
    light: "border-leaf/60 bg-leaf-soft/35 text-leaf-deep",
    dark: "border-[color:var(--leaf-soft)] bg-white/10 text-white backdrop-blur",
    solid: "border-white/50 bg-leaf text-white",
  } as const;
  const stem = tone === "dark" ? "bg-[color:var(--leaf-soft)]" : "bg-leaf";

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span className={`hidden h-[2px] w-7 rounded-full sm:block ${stem}`} />
      <span
        className={`relative inline-flex items-center gap-2 border-y border-r border-l-[3px] px-3.5 py-1.5 text-[11px] font-bold uppercase leading-none tracking-[0.22em] [border-radius:2px_16px_2px_16px] ${tones[tone]}`}
      >
        <span className={`h-1.5 w-1.5 animate-seed-pulse rounded-full ${stem}`} />
        {children}
      </span>
    </span>
  );
}
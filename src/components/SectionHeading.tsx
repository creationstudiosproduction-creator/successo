import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}
    >
      {eyebrow && (
        <div
          className={`mb-4 inline-flex items-center gap-2 rounded-full border border-leaf/30 bg-leaf-soft/50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-leaf-deep`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
          {eyebrow}
        </div>
      )}
      <h2 className="font-display text-4xl font-bold leading-tight text-bark md:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-lg leading-relaxed text-earth">{description}</p>
      )}
    </div>
  );
}
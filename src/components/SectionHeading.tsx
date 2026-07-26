import type { ReactNode } from "react";
import { OrganicTag } from "@/components/OrganicTag";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
  tone = "light",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}
    >
      {eyebrow && <OrganicTag tone={tone} className="mb-5">{eyebrow}</OrganicTag>}
      <h2
        className={`font-display text-4xl font-bold leading-tight md:text-5xl ${
          tone === "dark" ? "text-white" : "text-bark"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-lg leading-relaxed ${tone === "dark" ? "text-white/80" : "text-earth"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
import type { ReactNode } from "react";
import { OrganicTag } from "@/components/OrganicTag";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
  tone = "light",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  tone?: "light" | "dark";
  as?: "h1" | "h2";
}) {
  return (
    <div
      className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}
    >
      {eyebrow && <OrganicTag tone={tone} className="mb-5">{eyebrow}</OrganicTag>}
      <Tag
        className={`font-display text-4xl font-bold leading-tight md:text-5xl ${
          tone === "dark" ? "text-white" : "text-bark"
        }`}
      >
        {title}
      </Tag>
      {description && (
        <p className={`mt-5 text-lg leading-relaxed ${tone === "dark" ? "text-white/90" : "text-earth"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
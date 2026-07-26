import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

export type RevealVariant = "up" | "scale" | "tilt" | "left" | "right" | "mask";

export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
  variant = "up",
  immediate = false,
}: {
  children: ReactNode;
  delay?: number;
  as?: ElementType;
  className?: string;
  variant?: RevealVariant;
  /** Anima al montar (entrada tipo motion graphics) en vez de esperar el scroll. */
  immediate?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const raf = useRef(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (immediate) {
      const r1 = requestAnimationFrame(() => {
        const r2 = requestAnimationFrame(() => setVisible(true));
        raf.current = r2;
      });
      raf.current = r1;
      return () => {
        if (raf.current) cancelAnimationFrame(raf.current);
      };
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [immediate]);

  return (
    <Tag
      ref={ref}
      data-reveal={visible ? "visible" : "hidden"}
      data-variant={variant}
      data-ramp={immediate ? "on" : undefined}
      style={{ ["--reveal-delay" as string]: `${delay}ms` }}
      className={className}
    >
      {children}
    </Tag>
  );
}
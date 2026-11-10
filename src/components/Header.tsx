import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Leaf, Linkedin, MessageCircle, Navigation, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import logoAsset from "@/assets/successo-logo.png.asset.json";
import { trackWhatsAppClick } from "@/lib/meta-pixel";
import { SOCIAL_LINKS, WAZE_URL, WHATSAPP_DISPLAY, waLink } from "@/lib/contact";
import { ScrollProgress } from "@/components/ScrollProgress";

const nav = [
  { to: "/", label: "Inicio" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/b-corp", label: "Empresa B" },
  { to: "/soluciones", label: "Soluciones" },
  { to: "/planes-de-manejo", label: "Planes" },
  { to: "/instructivos", label: "Instructivos" },
  { to: "/testimoniales", label: "Testimonios" },
  { to: "/blog", label: "Blog" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-[1000] w-full transition-all ${
        scrolled
          ? "border-b border-border/60 bg-background/95 shadow-sm backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div
        className={`relative z-[1020] mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-500 sm:px-6 lg:px-10 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <img
            src={logoAsset.url}
            alt="Successo by Novigo Natura"
            className={`w-auto transition-all duration-500 ${scrolled ? "h-11 sm:h-12" : "h-14 sm:h-16"}`}
            width={180}
            height={80}
            fetchPriority="high"
            decoding="async"
          />
        </Link>
        <nav className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="rounded-full px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-leaf-100 hover:text-leaf-800"
              activeProps={{ className: "text-leaf-800 bg-leaf-100" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Link
            to="/contacto"
            className="inline-flex items-center gap-2 rounded-full bg-leaf-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-leaf/30 transition-all hover:-translate-y-0.5 hover:bg-leaf-800 hover:shadow-md"
          >
            Solicita asesoría
          </Link>
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          className="relative z-[1030] grid h-12 w-12 place-items-center rounded-full bg-leaf text-white shadow-lg shadow-leaf/30 ring-2 ring-white/80 lg:hidden"
          aria-label="Menú"
          aria-expanded={open}
        >
          {!open && (
            <span className="pointer-events-none absolute inset-0 animate-ripple rounded-full bg-leaf/30" />
          )}
          {open ? (
            <X className="relative h-6 w-6" />
          ) : (
            <span className="relative flex flex-col items-end gap-[5px]">
              <span className="block h-[2.5px] w-6 rounded-full bg-white" />
              <span className="block h-[2.5px] w-4 rounded-full bg-white" />
              <span className="block h-[2.5px] w-5 rounded-full bg-white" />
            </span>
          )}
        </button>
      </div>
      <ScrollProgress />
      {open && mounted && createPortal(
        <div className="fixed inset-0 z-[950] h-dvh overflow-y-auto bg-cream/[0.98] pt-20 backdrop-blur-xl lg:hidden">
          {/* Formas orgánicas en movimiento */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -left-16 top-8 h-56 w-56 animate-float-slow bg-leaf-soft blur-2xl [border-radius:62%_38%_46%_54%/48%_56%_44%_52%]" />
            <div className="absolute -right-10 top-1/3 h-64 w-64 animate-drift bg-leaf/15 blur-3xl [border-radius:38%_62%_58%_42%/54%_44%_56%_46%]" />
            <div className="absolute bottom-6 left-1/4 h-40 w-40 animate-float-slow bg-leaf-soft/70 blur-2xl [border-radius:48%_52%_36%_64%/58%_42%_58%_42%]" />
          </div>

          <nav className="relative mx-auto flex max-w-xl flex-col px-5 py-8">
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.3em] text-leaf-deep">
              <Leaf className="h-4 w-4 animate-sway" />
              Menú
            </div>
            <div className="mt-5 flex flex-col gap-2.5">
              {nav.map((n, i) => (
                <Link
                  key={n.to}
                  to={n.to}
                  onClick={() => setOpen(false)}
                  style={{ ["--i" as string]: `${i * 55}ms` }}
                  className="menu-item-in group relative flex items-center justify-between border border-border bg-white/85 px-5 py-4 shadow-sm transition-all active:scale-[0.98] [border-radius:6px_28px_6px_28px]"
                  activeProps={{ className: "border-leaf bg-leaf-soft" }}
                  activeOptions={{ exact: n.to === "/" }}
                >
                  <span className="font-display text-xl font-bold text-bark">{n.label}</span>
                  <span className="text-[10px] font-bold tabular-nums text-leaf-deep/70">
                    0{i + 1}
                  </span>
                </Link>
              ))}
            </div>

            <div
              className="menu-item-in mt-6 flex flex-col gap-3"
              style={{ ["--i" as string]: `${nav.length * 55}ms` }}
            >
              <a
                href={waLink("Hola Successo, quiero recibir asesoría técnica.", "SSW-HDR")}
                target="_blank"
                rel="noopener"
                onClick={() => {
                  trackWhatsAppClick({ placement: "header", contentName: "WhatsApp header" });
                  setOpen(false);
                }}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-leaf px-5 py-4 text-sm font-semibold text-white animate-glow-pulse"
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp {WHATSAPP_DISPLAY}
              </a>
              <Link
                to="/contacto"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-2xl border border-leaf px-5 py-4 text-sm font-semibold text-leaf-deep"
              >
                Solicita asesoría
              </Link>
              <div className="mt-2 flex items-center justify-center gap-3">
                <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener" aria-label="Facebook" className="rounded-full bg-white p-3 text-earth shadow-sm ring-1 ring-border">
                  <Facebook className="h-4 w-4" />
                </a>
                <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="rounded-full bg-white p-3 text-earth shadow-sm ring-1 ring-border">
                  <Instagram className="h-4 w-4" />
                </a>
                <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" className="rounded-full bg-white p-3 text-earth shadow-sm ring-1 ring-border">
                  <Linkedin className="h-4 w-4" />
                </a>
                <a href={WAZE_URL} target="_blank" rel="noopener" aria-label="Waze" className="rounded-full bg-white p-3 text-earth shadow-sm ring-1 ring-border">
                  <Navigation className="h-4 w-4" />
                </a>
              </div>
              <p className="pb-4 text-center text-xs text-earth">
                Ciudad San Cristóbal, zona 8 de Mixco · ¡Desintoxicando el planeta!
              </p>
            </div>
          </nav>
        </div>,
        document.body
      )}
    </header>
  );
}
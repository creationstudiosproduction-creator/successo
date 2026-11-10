import { ArrowUp, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { waLink } from "@/lib/contact";
import { trackWhatsAppClick } from "@/lib/meta-pixel";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2.5 pb-[env(safe-area-inset-bottom)] sm:bottom-5 sm:right-5 sm:gap-3">
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="grid h-11 w-11 place-items-center rounded-full bg-bark/90 text-white shadow-lg ring-1 ring-black/10 backdrop-blur transition-all hover:-translate-y-0.5 sm:h-12 sm:w-12"
          aria-label="Volver arriba"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
      <a
        href={waLink("Hola, me gustaría recibir información sobre las soluciones de Successo.", "SSW-FLT")}
        target="_blank"
        rel="noopener"
        onClick={() => trackWhatsAppClick({ placement: "flotante", contentName: "WhatsApp flotante" })}
        aria-label="Escríbenos por WhatsApp"
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl ring-1 ring-black/10 transition-transform hover:scale-105 sm:h-14 sm:w-14"
      >
        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-bark px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
          Escríbenos
        </span>
      </a>
    </div>
  );
}
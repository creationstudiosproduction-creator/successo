import { ArrowUp, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { waLink } from "@/lib/contact";

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="grid h-12 w-12 place-items-center rounded-full bg-bark text-white shadow-lg ring-1 ring-black/10 transition-all hover:-translate-y-0.5"
          aria-label="Volver arriba"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
      <a
        href={waLink("Hola, me gustaría recibir información sobre las soluciones de Successo.")}
        target="_blank"
        rel="noopener"
        aria-label="Escríbenos por WhatsApp"
        className="group relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl ring-1 ring-black/10 transition-transform hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" />
        <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-bark px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
          Escríbenos
        </span>
      </a>
    </div>
  );
}
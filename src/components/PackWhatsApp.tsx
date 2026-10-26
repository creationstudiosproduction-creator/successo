import { ArrowUpRight, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/contact";
import { newEventId, trackPixel } from "@/lib/meta-pixel";

export const PACK_MESSAGE = "Hola Successo, me interesa el Pack Suelo Sano de Q450, que incluye NOVICOR 100 SP de 5 kg y PENETRI 100 SL de 1 L. Quisiera confirmar disponibilidad y opciones de entrega.";

export function PackWhatsApp({ placement, compact = false, label }: { placement: string; compact?: boolean; label?: string }) {
  return (
    <a href={waLink(PACK_MESSAGE)} target="_blank" rel="noopener noreferrer"
      data-pack-cta={placement}
      onClick={() => {
        const params = { content_name: "Pack Suelo Sano", placement, value: 450, currency: "GTQ" };
        trackPixel("Contact", params, newEventId());
        window.fbq?.("trackCustom", "WhatsAppClick", params);
      }}
      className={`inline-flex min-h-12 max-w-full items-center justify-center gap-3 rounded-lg bg-leaf-800 text-center font-semibold text-primary-foreground transition-colors hover:bg-leaf-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${compact ? "px-4 py-3 text-sm" : "px-6 py-4 text-base"}`}>
      <MessageCircle className="h-5 w-5 shrink-0" />
      {label ?? (compact ? "Solicitar pack" : "Quiero mi Pack Suelo Sano")}
      {!compact && <ArrowUpRight className="h-5 w-5 shrink-0" />}
    </a>
  );
}
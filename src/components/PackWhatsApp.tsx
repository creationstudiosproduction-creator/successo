import { ArrowUpRight, MessageCircle } from "lucide-react";
import { waLink } from "@/lib/contact";
import { trackWhatsAppClick } from "@/lib/meta-pixel";
import { PACK_CROPS, PACK_ORIGIN_CODE, setPackCrop, usePackCrop, type PackCrop } from "@/lib/pack-crop";

export function buildPackMessage(crop: PackCrop | null) {
  const cultivo = crop ? ` Mi cultivo es ${crop.toLowerCase()}.` : "";
  return `Hola Successo, me interesa el Pack Suelo Sano de Q450 (NOVICOR 100 SP de 5 kg + PENETRI 100 SL de 1 L).${cultivo} Quisiera orientación y confirmar disponibilidad y entrega. ${PACK_ORIGIN_CODE}`;
}

/** Selector de cultivo: el valor elegido viaja en el mensaje de WhatsApp y en el evento del Pixel. */
export function CropSelector({ tone = "light" }: { tone?: "light" | "dark" }) {
  const crop = usePackCrop();
  const dark = tone === "dark";
  return (
    <fieldset className="max-w-xl">
      <legend className={`text-sm font-semibold ${dark ? "text-leaf-100" : "text-leaf-900"}`}>¿Qué cultivo manejás?</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {PACK_CROPS.map((c) => {
          const active = crop === c;
          return (
            <button key={c} type="button" aria-pressed={active} onClick={() => setPackCrop(active ? null : c)}
              className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                active
                  ? "border-leaf-800 bg-leaf-800 text-primary-foreground"
                  : dark
                    ? "border-leaf-600 text-leaf-100 hover:bg-leaf-800"
                    : "border-leaf-300 bg-background text-leaf-900 hover:bg-leaf-100"
              }`}>
              {c}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function PackWhatsApp({ placement, compact = false, label }: { placement: string; compact?: boolean; label?: string }) {
  const crop = usePackCrop();
  return (
    <a href={waLink(buildPackMessage(crop))} target="_blank" rel="noopener noreferrer"
      data-pack-cta={placement}
      onClick={() => trackWhatsAppClick({ placement, contentName: "Pack Suelo Sano", product: "Pack Suelo Sano", crop: crop ?? "no_indicado" })}
      className={`inline-flex min-h-12 max-w-full items-center justify-center gap-3 rounded-lg bg-leaf-800 text-center font-semibold text-primary-foreground transition-colors hover:bg-leaf-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring ${compact ? "px-4 py-3 text-sm" : "px-6 py-4 text-base"}`}>
      <MessageCircle className="h-5 w-5 shrink-0" />
      {label ?? (compact ? "Solicitar pack" : "Quiero mi Pack Suelo Sano")}
      {!compact && <ArrowUpRight className="h-5 w-5 shrink-0" />}
    </a>
  );
}

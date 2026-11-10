import { useState } from "react";
import { z } from "zod";
import { Send } from "lucide-react";
import { waLink } from "@/lib/contact";
import { newEventId, trackPixel, trackWhatsAppClick } from "@/lib/meta-pixel";
import { sendMetaEvent } from "@/lib/meta-capi.functions";

const schema = z.object({
  nombre: z.string().trim().min(2, "Ingresa tu nombre").max(80),
  empresa: z.string().trim().max(80).optional().or(z.literal("")),
  email: z.string().trim().email("Correo inválido").max(120),
  telefono: z.string().trim().max(30).optional().or(z.literal("")),
  pais: z.string().trim().max(60).optional().or(z.literal("")),
  cultivo: z.string().trim().max(60).optional().or(z.literal("")),
  mensaje: z.string().trim().min(10, "Cuéntanos un poco más").max(1000),
});

type FieldErrors = Partial<Record<keyof z.infer<typeof schema>, string>>;

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      const fe: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors;
        if (!fe[key]) fe[key] = issue.message;
      }
      setErrors(fe);
      return;
    }
    setErrors({});
    const d = parsed.data;
    const msg = [
      "Hola Successo, me interesa recibir información:",
      "",
      `• Nombre: ${d.nombre}`,
      d.empresa ? `• Empresa: ${d.empresa}` : null,
      `• Correo: ${d.email}`,
      d.telefono ? `• Teléfono: ${d.telefono}` : null,
      d.pais ? `• País: ${d.pais}` : null,
      d.cultivo ? `• Cultivo: ${d.cultivo}` : null,
      "",
      "Mensaje:",
      d.mensaje,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(msg, "SSW-FRM"), "_blank", "noopener,noreferrer");
    const eventId = newEventId();
    trackPixel("Lead", { content_name: d.cultivo || "Contacto general" }, eventId);
    void sendMetaEvent({
      data: {
        eventName: "Lead",
        eventId,
        eventSourceUrl: typeof window !== "undefined" ? window.location.href : undefined,
        email: d.email,
        phone: d.telefono || undefined,
        customData: { content_name: d.cultivo || "Contacto general" },
      },
    }).catch(() => {});
    trackWhatsAppClick({ placement: "formulario", contentName: "Formulario de contacto", crop: d.cultivo || undefined });
    setStatus("sent");
  }

  const inputCls =
    "w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-bark placeholder:text-muted-foreground focus:border-leaf focus:outline-none focus:ring-2 focus:ring-leaf/30";

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className={compact ? "grid grid-cols-1 gap-4" : "grid grid-cols-1 gap-4 md:grid-cols-2"}>
        <Field label="Nombre" name="nombre" error={errors.nombre} required>
          <input name="nombre" className={inputCls} placeholder="Tu nombre" />
        </Field>
        <Field label="Empresa" name="empresa" error={errors.empresa}>
          <input name="empresa" className={inputCls} placeholder="Nombre de tu empresa" />
        </Field>
        <Field label="Correo" name="email" error={errors.email} required>
          <input name="email" type="email" className={inputCls} placeholder="tucorreo@empresa.com" />
        </Field>
        <Field label="Teléfono / WhatsApp" name="telefono" error={errors.telefono}>
          <input name="telefono" className={inputCls} placeholder="+502 0000 0000" />
        </Field>
        <Field label="País" name="pais" error={errors.pais}>
          <input name="pais" className={inputCls} placeholder="Guatemala" />
        </Field>
        <Field label="Cultivo de interés" name="cultivo" error={errors.cultivo}>
          <input name="cultivo" className={inputCls} placeholder="Banano, café, aguacate…" />
        </Field>
      </div>
      <Field label="Mensaje" name="mensaje" error={errors.mensaje} required>
        <textarea
          name="mensaje"
          rows={5}
          className={inputCls + " resize-none"}
          placeholder="Cuéntanos qué necesitas resolver."
        />
      </Field>
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-xs text-muted-foreground">
          Al enviar abrimos WhatsApp con tu mensaje pre-cargado para atenderte al instante.
        </p>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-leaf px-6 py-3 text-sm font-semibold text-white shadow-md shadow-leaf/30 transition-all hover:bg-leaf-deep hover:shadow-lg"
        >
          {status === "sent" ? "Enviar otra vez" : "Enviar por WhatsApp"} <Send className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  error,
  required,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block" htmlFor={name}>
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-bark">
        {label} {required && <span className="text-leaf-deep">*</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-destructive">{error}</span>}
    </label>
  );
}
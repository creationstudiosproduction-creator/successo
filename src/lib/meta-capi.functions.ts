import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getRequestHeader } from "@tanstack/react-start/server";

const inputSchema = z.object({
  eventName: z.string().min(1).max(60),
  eventId: z.string().min(1).max(80),
  eventSourceUrl: z.string().url().max(500).optional(),
  email: z.string().max(160).optional(),
  phone: z.string().max(40).optional(),
  fbp: z.string().max(200).optional(),
  fbc: z.string().max(300).optional(),
  userAgent: z.string().max(500).optional(),
  externalId: z.string().max(120).optional(),
  customData: z.record(z.string(), z.union([z.string(), z.number()])).optional(),
});

async function sha256(value: string) {
  const data = new TextEncoder().encode(value.trim().toLowerCase());
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/** Envía eventos server-side a la Conversions API de Meta (deduplicados con el Pixel por eventID). */
export const sendMetaEvent = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => inputSchema.parse(data))
  .handler(async ({ data }) => {
    const token = process.env.META_CAPI_ACCESS_TOKEN;
    const pixelId = process.env.META_PIXEL_ID ?? "4307726649511481";
    if (!token) {
      console.error("[Meta CAPI] META_CAPI_ACCESS_TOKEN no está configurado; evento no enviado:", data.eventName);
      return { ok: false as const, reason: "missing_token" };
    }

    const userData: Record<string, string | string[]> = {};
    try {
      const ip = (getRequestHeader("cf-connecting-ip") || getRequestHeader("x-forwarded-for") || "")
        .split(",")[0]
        ?.trim();
      if (ip) userData.client_ip_address = ip;
    } catch {
      /* sin headers disponibles */
    }
    if (data.fbp) userData.fbp = data.fbp;
    if (data.fbc) userData.fbc = data.fbc;
    if (data.userAgent) userData.client_user_agent = data.userAgent;
    if (data.email) userData.em = [await sha256(data.email)];
    if (data.externalId) userData.external_id = [await sha256(data.externalId)];
    if (data.phone) userData.ph = [await sha256(data.phone.replace(/[^0-9]/g, ""))];

    let res: Response;
    try {
      res = await fetch(`https://graph.facebook.com/v21.0/${pixelId}/events`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access_token: token,
        data: [
          {
            event_name: data.eventName,
            event_time: Math.floor(Date.now() / 1000),
            event_id: data.eventId,
            event_source_url: data.eventSourceUrl,
            action_source: "website",
            user_data: userData,
            custom_data: data.customData ?? {},
          },
        ],
      }),
      });
    } catch (err) {
      console.error("[Meta CAPI] Error de red al enviar", data.eventName, err instanceof Error ? err.message : err);
      return { ok: false as const, reason: "network_error" };
    }

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error(`[Meta CAPI] Meta respondió ${res.status} para ${data.eventName}:`, detail.slice(0, 500));
      return { ok: false as const, reason: `http_${res.status}` };
    }
    return { ok: true as const };
  });

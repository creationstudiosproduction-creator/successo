import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const inputSchema = z.object({
  eventName: z.string().min(1).max(60),
  eventId: z.string().min(1).max(80),
  eventSourceUrl: z.string().url().max(500).optional(),
  email: z.string().max(160).optional(),
  phone: z.string().max(40).optional(),
  fbp: z.string().max(200).optional(),
  fbc: z.string().max(300).optional(),
  userAgent: z.string().max(500).optional(),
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
    if (!token) return { ok: false as const, reason: "missing_token" };

    const userData: Record<string, string | string[]> = {};
    if (data.fbp) userData.fbp = data.fbp;
    if (data.fbc) userData.fbc = data.fbc;
    if (data.userAgent) userData.client_user_agent = data.userAgent;
    if (data.email) userData.em = [await sha256(data.email)];
    if (data.phone) userData.ph = [await sha256(data.phone.replace(/[^0-9]/g, ""))];

    const res = await fetch(`https://graph.facebook.com/v21.0/${pixelId}/events`, {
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

    if (!res.ok) return { ok: false as const, reason: `http_${res.status}` };
    return { ok: true as const };
  });

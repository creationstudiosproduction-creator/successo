import { sendMetaEvent } from "@/lib/meta-capi.functions";

export const META_PIXEL_ID = "4307726649511481";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export const metaPixelScript = `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');var vid;try{vid=localStorage.getItem('ssw_vid');if(!vid){vid='v_'+Date.now()+'_'+Math.random().toString(36).slice(2,12);localStorage.setItem('ssw_vid',vid);}}catch(x){}fbq('init','${META_PIXEL_ID}',vid?{external_id:vid}:{});fbq('track','PageView');`;

/** Envía un evento estándar al Pixel (navegador). */
export function trackPixel(event: string, params?: Record<string, unknown>, eventId?: string) {
  if (typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", event, params ?? {}, eventId ? { eventID: eventId } : undefined);
}

export function newEventId() {
  return `evt_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function readCookie(name: string) {
  if (typeof document === "undefined") return undefined;
  return document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${name}=`))
    ?.split("=")
    .slice(1)
    .join("=");
}

/** Id anónimo estable por visitante (localStorage). */
export function getVisitorId(): string | undefined {
  try {
    const key = "ssw_vid";
    let id = window.localStorage.getItem(key);
    if (!id) {
      id = `v_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
      window.localStorage.setItem(key, id);
    }
    return id;
  } catch {
    return undefined;
  }
}

/** Guarda fbclid en la cookie _fbc (fb.1.<ms>.<fbclid>) si falta. Vigencia 90 días. */
export function captureFbclid() {
  try {
    if (readCookie("_fbc")) return;
    const fbclid = new URLSearchParams(window.location.search).get("fbclid");
    if (!fbclid) return;
    const value = `fb.1.${Date.now()}.${fbclid}`;
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `_fbc=${value}; Max-Age=${90 * 24 * 60 * 60}; Path=/; SameSite=Lax${secure}`;
  } catch {
    /* noop */
  }
}

/** Espera (máx. ~1.5 s, cada 150 ms) a que el Pixel cree _fbp; si no, la genera con formato oficial. */
async function ensureFbp(): Promise<string | undefined> {
  for (let i = 0; i < 10; i++) {
    const v = readCookie("_fbp");
    if (v) return v;
    await new Promise((r) => setTimeout(r, 150));
  }
  const existing = readCookie("_fbp");
  if (existing) return existing;
  try {
    const rand = String(Math.floor(1e9 + Math.random() * 9e9));
    const value = `fb.1.${Date.now()}.${rand}`;
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `_fbp=${value}; Max-Age=${90 * 24 * 60 * 60}; Path=/; SameSite=Lax${secure}`;
    return value;
  } catch {
    return undefined;
  }
}

/** Envía un evento por navegador y por Conversions API con el mismo eventId (no bloqueante). */
export function trackDualEvent(eventName: string, params: Record<string, string | number>) {
  if (typeof window === "undefined") return;
  const eventId = newEventId();
  try {
    trackPixel(eventName, params, eventId);
  } catch {
    /* noop */
  }
  const eventSourceUrl = window.location.href;
  void ensureFbp()
    .then((fbp) =>
      sendMetaEvent({
      data: {
        eventName,
        eventId,
        eventSourceUrl,
        fbp,
        fbc: readCookie("_fbc"),
        userAgent: navigator.userAgent,
        externalId: getVisitorId(),
        customData: params,
      },
      }),
    )
    .catch(() => {});
  return eventId;
}

/** Registra un clic a WhatsApp: Contact (Pixel + CAPI deduplicado) y WhatsAppClick custom. */
export function trackWhatsAppClick({
  placement,
  product,
  crop,
  contentName,
}: {
  placement: string;
  product?: string;
  crop?: string;
  contentName?: string;
}) {
  if (typeof window === "undefined") return;
  const params: Record<string, string> = {
    content_name: contentName ?? product ?? "WhatsApp",
    placement,
    origin: "SSW",
  };
  if (product) params.product = product;
  if (crop) params.crop = crop;
  trackDualEvent("Contact", params);
  try {
    window.fbq?.("trackCustom", "WhatsAppClick", params);
  } catch {
    /* noop */
  }
}

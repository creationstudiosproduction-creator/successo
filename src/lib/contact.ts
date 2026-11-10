export const WHATSAPP_NUMBER = "50222995800";
export const WHATSAPP_DISPLAY = "+502 2299 5800";
export const CONTACT_EMAIL = "contacto@successo.bio";
export const CONTACT_ADDRESS =
  "Ciudad San Cristóbal, zona 8 de Mixco, Guatemala";

/** Agencia que desarrolla el sitio. */
export const AGENCY_URL = "https://domarketingconsulting.com";
export const AGENCY_NAME = "Do Marketing Consulting";


export const WAZE_URL =
  "https://ul.waze.com/ul?venue_id=176554130.1765541298.5216037&overview=yes&utm_campaign=default&utm_source=waze_website&utm_medium=lm_share_location";

export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/successo.bio/",
  instagram: "https://www.instagram.com/successo.bio/",
  linkedin: "https://www.linkedin.com/company/successo-bio",
} as const;

/** Agrega el código de origen entre corchetes al final del mensaje (sin duplicarlo). */
export function withOrigin(message: string, code: string) {
  const tag = `[${code}]`;
  return message.trimEnd().endsWith(tag) ? message : `${message.trimEnd()} ${tag}`;
}

export function waLink(message?: string, code?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  let text = message;
  if (code) text = withOrigin(message ?? "Hola Successo, quiero información.", code);
  if (!text) return base;
  return `${base}?text=${encodeURIComponent(text)}`;
}

/** Código de origen para un producto: SSW-<SLUG EN MAYÚSCULAS>. */
export function productOriginCode(slug: string) {
  return `SSW-${slug.toUpperCase()}`;
}

/** Mensaje de WhatsApp personalizado por producto. */
export function productWaLink(opts: {
  slug: string;
  nameNational: string;
  nameInternational?: string;
  type?: string;
}) {
  const alias = opts.nameInternational ? ` (${opts.nameInternational})` : "";
  const tipo = opts.type ? ` — ${opts.type}` : "";
  return waLink(
    `Hola Successo, quiero solicitar información y cotización de ${opts.nameNational}${alias}${tipo}. ¿Me pueden asesorar sobre dosis y disponibilidad?`,
    productOriginCode(opts.slug),
  );
}
export const WHATSAPP_NUMBER = "50222995800";
export const WHATSAPP_DISPLAY = "+502 2299 5800";
export const CONTACT_EMAIL = "info@novigonatura.com";
export const CONTACT_ADDRESS =
  "Km 16.5 Carretera al Salvador, Fraijanes, Guatemala";

export function waLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}
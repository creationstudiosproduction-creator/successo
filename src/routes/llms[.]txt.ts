import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { products, categoryGroups } from "@/data/products";
import { blogPosts } from "@/data/blog";
import { SITE_URL } from "@/lib/seo";
import { CONTACT_ADDRESS, CONTACT_EMAIL, WHATSAPP_DISPLAY } from "@/lib/contact";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: async () => {
        const lines = [
          `# Agroindustrias Successo (Grupo Novigo Natura)`,
          ``,
          `> Fabricante y distribuidor de bioinsumos agrícolas en Guatemala: insecticidas y fungicidas microbiológicos, nematicidas biológicos, bioestimulantes, nutrición vegetal, coadyuvantes, biorremediadores, control etológico, rodenticidas y línea pecuaria. Lema: ¡Desintoxicando el planeta!`,
          ``,
          `- Sede: ${CONTACT_ADDRESS}`,
          `- WhatsApp / teléfono: ${WHATSAPP_DISPLAY}`,
          `- Correo: ${CONTACT_EMAIL}`,
          `- Presencia: Guatemala, México y Chile`,
          ``,
          `## Páginas principales`,
          `- [Inicio](${SITE_URL}/): visión general de soluciones biológicas.`,
          `- [Nosotros](${SITE_URL}/nosotros): misión, visión, valores e investigación.`,
          `- [Soluciones](${SITE_URL}/soluciones): portafolio completo por línea.`,
          `- [Planes de manejo](${SITE_URL}/planes-de-manejo): programas biológicos por cultivo.`,
          `- [Instructivos](${SITE_URL}/instructivos): uso, dosis y compatibilidad.`,
          `- [Testimoniales](${SITE_URL}/testimoniales): resultados de productores.`,
          `- [Blog técnico](${SITE_URL}/blog): boletines y casos de campo.`,
          `- [Contacto](${SITE_URL}/contacto): asesoría técnica y cotizaciones.`,
          ``,
          `## Líneas de producto`,
          ...categoryGroups.map((g) => `- [${g.title}](${SITE_URL}/soluciones/${g.slug}): ${g.description}`),
          ``,
          `## Fichas de producto`,
          ...products.map(
            (p) =>
              `- [${p.nameNational}${p.nameInternational ? ` (${p.nameInternational})` : ""}](${SITE_URL}/productos/${p.slug}): ${p.type} — ${p.description}`,
          ),
          ``,
          `## Contenido técnico`,
          ...blogPosts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.excerpt}`),
          ``,
        ];

        return new Response(lines.join("\n"), {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});

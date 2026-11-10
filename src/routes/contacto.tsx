import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { trackWhatsAppClick } from "@/lib/meta-pixel";
import { CONTACT_ADDRESS, CONTACT_EMAIL, WAZE_URL, WHATSAPP_DISPLAY, waLink } from "@/lib/contact";
import { pageHead, jsonLd, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    ...pageHead({
      title: "Contacto y asesoría técnica | Agroindustrias Successo",
      description:
        "Habla con un asesor técnico Successo. WhatsApp +502 2299 5800, sede en Ciudad San Cristóbal, zona 8 de Mixco, Guatemala. Cotizaciones y distribuidores.",
      path: "/contacto",
    }),
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": `${SITE_URL}/#localbusiness`,
        name: "Agroindustrias Successo",
        image: `${SITE_URL}/favicon.ico`,
        url: `${SITE_URL}/contacto`,
        telephone: "+50222995800",
        email: CONTACT_EMAIL,
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Ciudad San Cristóbal, zona 8 de Mixco",
          addressLocality: "Mixco",
          addressRegion: "Guatemala",
          addressCountry: "GT",
        },
        areaServed: ["GT", "MX", "CL"],
      }),
    ],
  }),
  component: ContactoPage,
});

const distribuidores = [
  { country: "Guatemala", detail: "Cobertura nacional · Sede corporativa", phone: WHATSAPP_DISPLAY },
  { country: "México", detail: "Distribuidores autorizados en zonas productivas", phone: WHATSAPP_DISPLAY },
  { country: "Chile", detail: "Centro de investigación y desarrollo", phone: WHATSAPP_DISPLAY },
];

function ContactoPage() {
  return (
    <div>
      <section className="defer-paint surface-tint py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading
            as="h1"
            eyebrow="Contáctanos"
            title="Contacto y asesoría técnica en bioinsumos"
            description="Completa el formulario, escríbenos directo o visítanos. Estamos para ayudarte a diseñar un manejo biológico exitoso."
          />
        </div>
      </section>

      <section className="defer-paint bg-background py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-5 lg:px-10">
          <div className="space-y-4 lg:col-span-2">
            <a
              href={waLink("Hola Successo, me interesa recibir asesoría técnica.", "SSW-CTO")}
              target="_blank"
              rel="noopener"
              onClick={() => trackWhatsAppClick({ placement: "contacto", contentName: "WhatsApp contacto" })}
              className="block rounded-3xl bg-leaf p-6 text-white shadow-lg shadow-leaf/20 transition-transform hover:-translate-y-1"
            >
              <MessageCircle className="h-6 w-6" />
              <div className="mt-4 text-xs font-semibold uppercase tracking-widest text-white/90">WhatsApp directo</div>
              <div className="mt-1 font-display text-2xl font-bold">{WHATSAPP_DISPLAY}</div>
              <div className="mt-1 text-sm text-white/90">Respuesta rápida en horario hábil.</div>
            </a>
            <div className="border border-border bg-white p-6 [border-radius:8px_40px_8px_40px]">
              <Mail className="h-6 w-6 text-leaf-deep" />
              <div className="mt-4 text-xs font-semibold uppercase tracking-widest text-leaf-deep">Correo</div>
              <a href={`mailto:${CONTACT_EMAIL}`} className="mt-1 block font-display text-lg font-bold text-bark hover:text-leaf-deep">
                {CONTACT_EMAIL}
              </a>
            </div>
            <div className="border border-border bg-white p-6 [border-radius:8px_40px_8px_40px]">
              <MapPin className="h-6 w-6 text-leaf-deep" />
              <div className="mt-4 text-xs font-semibold uppercase tracking-widest text-leaf-deep">Sede corporativa</div>
              <p className="mt-1 text-sm text-bark">{CONTACT_ADDRESS}</p>
              <a
                href={WAZE_URL}
                target="_blank"
                rel="noopener"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-leaf-deep hover:underline"
              >
                Abrir ubicación en Waze
              </a>
            </div>
          </div>
          <div className="border border-border bg-cream p-8 [border-radius:8px_48px_8px_48px] lg:col-span-3">
            <h2 className="font-display text-2xl font-bold text-bark">Cuéntanos qué necesitas</h2>
            <p className="mt-1 text-sm text-earth">Al enviar abrimos WhatsApp con tu mensaje listo.</p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <section className="defer-paint surface-tint py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading eyebrow="Distribuidores" title="Red regional Novigo Natura." />
          <Reveal className="reveal-group mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {distribuidores.map((d) => (
              <div key={d.country} className="border border-border bg-white p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-leaf hover:shadow-xl [border-radius:8px_40px_8px_40px]">
                <div className="text-xs font-semibold uppercase tracking-widest text-leaf-deep">{d.country}</div>
                <div className="mt-2 font-display text-xl font-bold text-bark">{d.detail}</div>
                <div className="mt-3 text-sm text-earth">Contacto: {d.phone}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
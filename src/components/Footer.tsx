import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { trackWhatsAppClick } from "@/lib/meta-pixel";
import logoAsset from "@/assets/successo-logo.png.asset.json";
import {
  AGENCY_NAME,
  AGENCY_URL,
  CONTACT_ADDRESS,
  CONTACT_EMAIL,
  SOCIAL_LINKS,
  WAZE_URL,
  WHATSAPP_DISPLAY,
  waLink,
} from "@/lib/contact";


export function Footer() {
  return (
    <footer className="mt-12">
      <div className="bg-leaf-900 text-white/85">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-10">
        <div className="md:col-span-2">
          <img
            src={logoAsset.url}
            alt="Successo"
            className="h-14 w-auto brightness-0 invert"
            width={220}
            height={100}
          />
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/80">
            Agroindustrias Successo forma parte del Grupo Novigo Natura, un consorcio
            internacional que desarrolla tecnologías biológicas para desintoxicar el
            planeta y devolver el equilibrio a la agricultura.
          </p>
          <div className="mt-6 flex gap-3">
            <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener" aria-label="Facebook" className="rounded-full bg-white/10 p-2.5 text-white ring-1 ring-white/20 transition-all hover:-translate-y-0.5 hover:bg-white/20">
              <Facebook className="h-4 w-4" />
            </a>
            <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="rounded-full bg-white/10 p-2.5 text-white ring-1 ring-white/20 transition-all hover:-translate-y-0.5 hover:bg-white/20">
              <Instagram className="h-4 w-4" />
            </a>
            <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" className="rounded-full bg-white/10 p-2.5 text-white ring-1 ring-white/20 transition-all hover:-translate-y-0.5 hover:bg-white/20">
              <Linkedin className="h-4 w-4" />
            </a>
            <a href={WAZE_URL} target="_blank" rel="noopener" aria-label="Ubicación en Waze" className="rounded-full bg-white/10 p-2.5 text-white ring-1 ring-white/20 transition-all hover:-translate-y-0.5 hover:bg-white/20">
              <Navigation className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Explora</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li><Link to="/nosotros" className="hover:text-white">Nosotros</Link></li>
            <li><Link to="/b-corp" className="hover:text-white">Empresa B</Link></li>
            <li><Link to="/soluciones" className="hover:text-white">Soluciones</Link></li>
            <li><Link to="/planes-de-manejo" className="hover:text-white">Planes de manejo</Link></li>
            <li><Link to="/instructivos" className="hover:text-white">Instructivos</Link></li>
            <li><Link to="/testimoniales" className="hover:text-white">Testimonios</Link></li>
            <li><Link to="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link to="/contacto" className="hover:text-white">Contacto</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-white">Contacto</h4>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-leaf-300" />
              <span>
                {CONTACT_ADDRESS}
                <a href={WAZE_URL} target="_blank" rel="noopener" className="mt-1 block font-semibold text-leaf-300 hover:underline">
                  Abrir en Waze
                </a>
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-leaf-300" />
              <a href={waLink(undefined, "SSW-FTR")} target="_blank" rel="noopener" onClick={() => trackWhatsAppClick({ placement: "footer", contentName: "WhatsApp footer" })} className="hover:text-white">
                {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-leaf-300" />
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">
                {CONTACT_EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 pb-2 pr-4 text-center text-xs text-white/65 sm:flex-row sm:px-6 sm:pr-24 lg:px-10 lg:pr-28">
          <p>© {new Date().getFullYear()} Agroindustrias Successo · Grupo Novigo Natura. Todos los derechos reservados.</p>
          <p className="flex flex-wrap items-center justify-center gap-x-1">
            <span>Desintoxicando el planeta.</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span>
              Powered by{" "}
              <a
                href={AGENCY_URL}
                target="_blank"
                rel="noopener"
                className="font-semibold text-white underline-offset-4 hover:underline"
              >
                {AGENCY_NAME}
              </a>
            </span>
          </p>
        </div>
      </div>

      </div>
    </footer>
  );
}
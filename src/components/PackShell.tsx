import { Link } from "@tanstack/react-router";
import logo from "@/assets/successo-logo.png.asset.json";
import { AGENCY_NAME, AGENCY_URL, CONTACT_ADDRESS, CONTACT_EMAIL, WHATSAPP_DISPLAY } from "@/lib/contact";
import { PackWhatsApp } from "@/components/PackWhatsApp";

export function PackHeader() {
  return <header className="border-b border-border bg-background">
    <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
      <Link to="/" aria-label="Successo · Inicio"><img src={logo.url} width={180} height={80} alt="Agroindustrias Successo" className="h-14 w-auto" /></Link>
      <PackWhatsApp compact placement="header" />
    </div>
  </header>;
}

export function PackFooter() {
  return <>
    <footer className="border-t border-border bg-background px-5 py-8 pb-32 sm:px-8 sm:pb-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 text-sm text-muted-foreground sm:flex-row">
        <div><p className="font-semibold text-foreground">Agroindustrias Successo S.A.</p><p className="mt-2">{CONTACT_ADDRESS}</p></div>
        <div className="space-y-2"><a className="block hover:underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><p>{WHATSAPP_DISPLAY}</p></div>
      </div>
      <p className="mx-auto mt-6 max-w-7xl border-t border-border pt-5 text-xs text-muted-foreground">
        Powered by{" "}
        <a className="font-semibold text-foreground hover:underline" href={AGENCY_URL} target="_blank" rel="noopener">
          {AGENCY_NAME}
        </a>
      </p>
    </footer>

    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] sm:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between gap-3"><div><p className="text-xs text-muted-foreground">Pack Suelo Sano</p><p className="text-2xl font-extrabold text-foreground">Q450</p></div><PackWhatsApp compact placement="mobile-fixed" /></div>
    </div>
  </>;
}
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PackHeader, PackFooter } from "@/components/PackShell";
import { FloatingActions } from "@/components/FloatingActions";
import { SITE_URL } from "@/lib/seo";
import { CONTACT_EMAIL, SOCIAL_LINKS, WHATSAPP_NUMBER } from "@/lib/contact";
import { META_PIXEL_ID, captureFbclid, metaPixelScript } from "@/lib/meta-pixel";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Agroindustrias Successo · Desintoxicando el planeta" },
      { name: "description", content: "Bioinsumos microbiológicos, bioestimulantes y nutrición vegetal para producir más y mejores resultados de forma sustentable." },
      { name: "author", content: "Agroindustrias Successo" },
      { name: "google-site-verification", content: "NimH0G1Gy5XwXj-zkj50er6G6q9HtLEHrbzg1naJYZ0" },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { property: "og:site_name", content: "Agroindustrias Successo" },
      { property: "og:locale", content: "es_GT" },
      { name: "geo.region", content: "GT" },
      { name: "geo.placename", content: "Ciudad San Cristóbal, Mixco, Guatemala" },
      { property: "og:title", content: "Agroindustrias Successo · Desintoxicando el planeta" },
      { property: "og:description", content: "Bioinsumos microbiológicos, bioestimulantes y nutrición vegetal para producir más y mejores resultados de forma sustentable." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Agroindustrias Successo · Desintoxicando el planeta" },
      { name: "twitter:description", content: "Bioinsumos microbiológicos, bioestimulantes y nutrición vegetal para producir más y mejores resultados de forma sustentable." },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Manrope:wght@500;600;700;800&family=Inter:wght@400;500;600;700&display=swap" },
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
    ],
    scripts: [
      { children: metaPixelScript },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${SITE_URL}/#organization`,
              name: "Agroindustrias Successo",
              alternateName: ["Successo", "Successo by Novigo Natura", "Grupo Novigo Natura"],
              url: SITE_URL,
              slogan: "¡Desintoxicando el planeta!",
              description:
                "Bioinsumos microbiológicos, bioestimulantes y nutrición vegetal para una agricultura productiva y sustentable.",
              email: CONTACT_EMAIL,
              telephone: `+${WHATSAPP_NUMBER}`,
              areaServed: ["GT", "MX", "CL"],
              address: {
                "@type": "PostalAddress",
                streetAddress: "Ciudad San Cristóbal, zona 8 de Mixco",
                addressLocality: "Mixco",
                addressRegion: "Guatemala",
                addressCountry: "GT",
              },
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: `+${WHATSAPP_NUMBER}`,
                  contactType: "customer support",
                  areaServed: ["GT", "MX", "CL"],
                  availableLanguage: ["es"],
                },
              ],
              sameAs: [SOCIAL_LINKS.facebook, SOCIAL_LINKS.instagram, SOCIAL_LINKS.linkedin],
            },
            {
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: SITE_URL,
              name: "Agroindustrias Successo",
              inLanguage: "es-GT",
              publisher: { "@id": `${SITE_URL}/#organization` },
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isPack = pathname.replace(/\/$/, "") === "/pack-suelo-sano";
  const firstRender = useRef(true);

  useEffect(() => {
    captureFbclid();
  }, []);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.fbq?.("track", "PageView");
  }, [pathname]);

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        {isPack ? <PackHeader /> : <Header />}
        <main className="flex-1">
          <Outlet />
        </main>
        {isPack ? <PackFooter /> : <Footer />}
        {!isPack && <FloatingActions />}
      </div>
    </QueryClientProvider>
  );
}

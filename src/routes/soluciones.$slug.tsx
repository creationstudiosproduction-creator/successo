import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductCard } from "@/components/ProductCard";
import { findGroup, productsByGroup, type CategoryGroup, type Product } from "@/data/products";
import { pageHead, jsonLd, breadcrumbJsonLd, SITE_URL } from "@/lib/seo";

export const Route = createFileRoute("/soluciones/$slug")({
  loader: ({ params }) => {
    const group = findGroup(params.slug as CategoryGroup);
    if (!group) throw notFound();
    return { group, items: productsByGroup(group.slug) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Línea no encontrada · Successo" }, { name: "robots", content: "noindex" }] };
    }
    const { group, items } = loaderData;
    return {
      ...pageHead({
        title: `${group.title} | Bioinsumos Successo`,
        description: `${group.description}`.slice(0, 158),
        path: `/soluciones/${group.slug}`,
      }),
      scripts: [
        breadcrumbJsonLd([
          { name: "Inicio", path: "/" },
          { name: "Soluciones", path: "/soluciones" },
          { name: group.title, path: `/soluciones/${group.slug}` },
        ]),
        jsonLd({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: group.title,
          description: group.description,
          url: `${SITE_URL}/soluciones/${group.slug}`,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: items.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.nameNational,
              url: `${SITE_URL}/productos/${p.slug}`,
            })),
          },
        }),
      ],
    };
  },
  component: GroupPage,
});

function GroupPage() {
  const { group, items } = Route.useLoaderData();
  return (
    <div>
      <section className="relative overflow-hidden bg-bark py-12 text-white">
        <div className="absolute inset-0 hero-radial opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Link to="/soluciones" className="inline-flex items-center gap-1.5 text-sm text-white/90 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Todas las soluciones
          </Link>
          <div className="mt-6 text-xs font-semibold uppercase tracking-widest text-[color:var(--leaf-soft)]">
            {group.tagline}
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-extrabold leading-tight sm:text-6xl">
            {group.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/90">{group.description}</p>
        </div>
      </section>

      <section className="defer-paint bg-background py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading eyebrow={`${items.length} productos`} title="Portafolio de la línea" />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p: Product) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
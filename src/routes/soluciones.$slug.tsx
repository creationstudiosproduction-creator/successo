import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductCard } from "@/components/ProductCard";
import { findGroup, productsByGroup, type CategoryGroup, type Product } from "@/data/products";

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
    const { group } = loaderData;
    return {
      meta: [
        { title: `${group.title} · Successo` },
        { name: "description", content: group.description },
        { property: "og:title", content: `${group.title} · Successo` },
        { property: "og:description", content: group.description },
      ],
    };
  },
  component: GroupPage,
});

function GroupPage() {
  const { group, items } = Route.useLoaderData();
  return (
    <div>
      <section className="relative overflow-hidden bg-bark py-20 text-white">
        <div className="absolute inset-0 hero-radial opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <Link to="/soluciones" className="inline-flex items-center gap-1.5 text-sm text-white/70 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Todas las soluciones
          </Link>
          <div className="mt-6 text-xs font-semibold uppercase tracking-widest text-[color:var(--leaf-soft)]">
            {group.tagline}
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-extrabold leading-tight sm:text-6xl">
            {group.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-white/85">{group.description}</p>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <SectionHeading eyebrow={`${items.length} productos`} title="Portafolio de la línea" />
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((p) => (
              <ProductCard key={(p as Product).slug} product={p as Product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
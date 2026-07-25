import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Beaker, Download, Sparkles, Star, Target } from "lucide-react";
import { findGroup, findProduct, productsByGroup, type Product } from "@/data/products";
import { waLink } from "@/lib/contact";
import { ProductCard } from "@/components/ProductCard";

export const Route = createFileRoute("/productos/$slug")({
  loader: ({ params }) => {
    const product = findProduct(params.slug);
    if (!product) throw notFound();
    const group = findGroup(product.group);
    const related = productsByGroup(product.group).filter((p) => p.slug !== product.slug).slice(0, 3);
    return { product, group, related };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Producto no encontrado · Successo" }, { name: "robots", content: "noindex" }] };
    }
    const { product } = loaderData;
    return {
      meta: [
        { title: `${product.nameNational} · Ficha técnica · Successo` },
        { name: "description", content: product.description },
        { property: "og:title", content: `${product.nameNational} · Successo` },
        { property: "og:description", content: product.description },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product, group, related } = Route.useLoaderData();
  const waMsg = `Hola, quisiera recibir la ficha técnica de ${product.nameNational}${product.nameInternational ? ` (${product.nameInternational})` : ""}.`;

  return (
    <div>
      <section className="bg-cream py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap items-center gap-2 text-xs text-earth">
            <Link to="/soluciones" className="hover:text-leaf-deep">Soluciones</Link>
            <span>/</span>
            {group && (
              <>
                <Link to="/soluciones/$slug" params={{ slug: group.slug }} className="hover:text-leaf-deep">
                  {group.title}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-bark">{product.nameNational}</span>
          </div>
        </div>
      </section>

      <section className="bg-background py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="overflow-hidden rounded-[2.5rem] border border-border bg-white shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-5">
              {/* Left: identity */}
              <div className="relative flex flex-col justify-between border-b border-border p-8 lg:col-span-2 lg:border-b-0 lg:border-r lg:p-12">
                <div className="absolute right-0 top-0 h-40 w-40 -translate-y-10 translate-x-10 rounded-full bg-leaf-soft blur-2xl" />
                <div className="relative">
                  <div className="inline-flex items-center gap-2 rounded-full border border-leaf/30 bg-leaf-soft/60 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-leaf-deep">
                    <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
                    {group?.title}
                  </div>
                  <div className="mt-6 text-sm font-semibold uppercase tracking-widest text-earth">Nacional</div>
                  <h1 className="mt-1 font-display text-4xl font-extrabold leading-tight text-bark sm:text-5xl">
                    {product.nameNational}
                  </h1>
                  {product.nameInternational && (
                    <>
                      <div className="mt-6 text-sm font-semibold uppercase tracking-widest text-earth">Internacional</div>
                      <div className="mt-1 font-display text-3xl font-bold text-bark">
                        {product.nameInternational}
                      </div>
                    </>
                  )}
                </div>
                <div className="relative mt-10">
                  <a
                    href={waLink(waMsg)}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-leaf px-6 py-4 text-sm font-semibold text-white shadow-md shadow-leaf/30 transition-all hover:bg-leaf-deep sm:w-auto"
                  >
                    <Download className="h-4 w-4" />
                    {product.hasSheet ? "Descargar ficha técnica" : "Solicitar ficha técnica"}
                  </a>
                  <div className="mt-6 flex items-center gap-3 border-t border-border pt-6">
                    <span className="text-xs font-semibold uppercase tracking-wider text-earth">Valoraciones:</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star key={n} className="h-4 w-4 fill-leaf text-leaf" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: details */}
              <div className="p-8 lg:col-span-3 lg:p-12">
                <div className="text-center lg:text-left">
                  <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-bark">
                    {product.type}
                  </h2>
                  {product.formulation && (
                    <p className="mt-1 text-lg font-semibold text-earth">{product.formulation}</p>
                  )}
                </div>
                <p className="mt-8 text-base leading-relaxed text-bark">{product.description}</p>

                <dl className="mt-8 space-y-6">
                  {product.application && (
                    <Row label="Aplicación" icon={Sparkles}>
                      {product.application}
                    </Row>
                  )}
                  {product.actives && (
                    <Row label="Ingredientes activos" icon={Beaker}>
                      <span className="italic">{product.actives}</span>
                    </Row>
                  )}
                  {product.targets && (
                    <Row label="Especialmente efectivo para" icon={Target}>
                      {product.targets}
                    </Row>
                  )}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-cream py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
            <div className="flex items-end justify-between">
              <div>
                <div className="text-xs font-semibold uppercase tracking-widest text-leaf-deep">Complementa tu manejo</div>
                <h2 className="mt-2 font-display text-3xl font-bold text-bark">Productos relacionados</h2>
              </div>
              {group && (
                <Link
                  to="/soluciones/$slug"
                  params={{ slug: group.slug }}
                  className="hidden items-center gap-1.5 text-sm font-semibold text-bark hover:text-leaf-deep md:inline-flex"
                >
                  Ver línea completa
                </Link>
              )}
            </div>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p: Product) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-background py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Link to="/soluciones" className="inline-flex items-center gap-2 text-sm font-semibold text-earth hover:text-leaf-deep">
            <ArrowLeft className="h-4 w-4" /> Volver al portafolio
          </Link>
        </div>
      </section>
    </div>
  );
}

function Row({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-[auto,1fr] gap-4">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-leaf-soft text-leaf-deep">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <dt className="text-xs font-semibold uppercase tracking-wider text-leaf-deep">{label}</dt>
        <dd className="mt-1 text-sm leading-relaxed text-bark">{children}</dd>
      </div>
    </div>
  );
}
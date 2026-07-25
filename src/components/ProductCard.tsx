import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/productos/$slug"
      params={{ slug: product.slug }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-leaf hover:shadow-xl hover:shadow-leaf/10"
    >
      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-leaf-soft opacity-0 blur-2xl transition-opacity group-hover:opacity-70" />
      <div className="relative">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-leaf-deep">
          <span className="h-1.5 w-1.5 rounded-full bg-leaf" />
          {product.type}
        </div>
        <h3 className="mt-3 font-display text-2xl font-bold leading-tight text-bark">
          {product.nameNational}
        </h3>
        {product.nameInternational && (
          <p className="mt-1 text-sm font-medium text-earth">
            Internacional: <span className="text-bark">{product.nameInternational}</span>
          </p>
        )}
        <p className="mt-4 line-clamp-3 text-sm text-earth">{product.description}</p>
        <div className="mt-6 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-leaf-deep">
            Ver ficha <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
          {product.hasSheet && (
            <span className="inline-flex items-center gap-1 rounded-full bg-leaf-soft px-2.5 py-1 text-[11px] font-semibold text-leaf-deep">
              <Sparkles className="h-3 w-3" /> Ficha técnica
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
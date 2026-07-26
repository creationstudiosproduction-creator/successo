import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import { OrganicTag } from "@/components/OrganicTag";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/productos/$slug"
      params={{ slug: product.slug }}
      className="group relative flex w-full flex-col overflow-hidden border border-border bg-card p-6 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-leaf hover:shadow-2xl hover:shadow-leaf/15 [border-radius:8px_44px_8px_44px]"
    >
      <div className="absolute -right-16 -top-16 h-44 w-44 bg-leaf-soft opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-70 [border-radius:62%_38%_46%_54%/48%_56%_44%_52%]" />
      <div className="relative">
        <OrganicTag>{product.type}</OrganicTag>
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
            <span className="inline-flex items-center gap-1 border-l-[3px] border-leaf bg-leaf-soft px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-leaf-deep [border-radius:2px_12px_2px_12px]">
              <Sparkles className="h-3 w-3" /> Ficha técnica
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
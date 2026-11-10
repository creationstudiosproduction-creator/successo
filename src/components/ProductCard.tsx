import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { OrganicTag } from "@/components/OrganicTag";
import { productWaLink } from "@/lib/contact";
import { trackWhatsAppClick } from "@/lib/meta-pixel";
import { productImage } from "@/data/product-images";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const image = productImage(product.slug);
  return (
    <div className="group relative flex w-full flex-col overflow-hidden border border-border bg-card p-6 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-leaf hover:shadow-2xl hover:shadow-leaf/15 [border-radius:8px_44px_8px_44px]">
      <div className="absolute -right-16 -top-16 h-44 w-44 bg-leaf-soft opacity-0 blur-2xl transition-opacity duration-700 group-hover:opacity-70 [border-radius:62%_38%_46%_54%/48%_56%_44%_52%]" />
      <div className="relative flex flex-1 flex-col">
        {image && (
          <Link
            to="/productos/$slug"
            params={{ slug: product.slug }}
            className="mb-4 grid h-44 place-items-center"
          >
            <img
              src={image}
              alt={`Envase de ${product.nameNational}, ${product.type}`}
              loading="lazy"
              decoding="async"
              width="700"
              height="980"
              className="h-40 w-auto object-contain drop-shadow-xl transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
        )}
        <OrganicTag>{product.type}</OrganicTag>
        <Link to="/productos/$slug" params={{ slug: product.slug }} className="mt-3 block">
          <h3 className="font-display text-2xl font-bold leading-tight text-bark transition-colors group-hover:text-leaf-deep">
            {product.nameNational}
          </h3>
          {product.nameInternational && (
            <p className="mt-1 text-sm font-medium text-earth">
              Internacional: <span className="text-bark">{product.nameInternational}</span>
            </p>
          )}
          <p className="mt-4 line-clamp-3 text-sm text-earth">{product.description}</p>
        </Link>
        <div className="mt-6 flex flex-1 flex-col justify-end gap-3">
          <a
            href={productWaLink(product)}
            target="_blank"
            rel="noopener"
            onClick={() => trackWhatsAppClick({ placement: "producto-card", product: product.nameNational })}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-leaf px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-leaf/25 transition-all hover:bg-leaf-deep hover:shadow-md"
          >
            <MessageCircle className="h-4 w-4" />
            Solicitar este producto
          </a>
          <Link
            to="/productos/$slug"
            params={{ slug: product.slug }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-leaf-deep hover:underline"
          >
            Ver ficha técnica
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}
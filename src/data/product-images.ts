import trihb from "@/assets/product-trihb.webp.asset.json";
import biobtbp from "@/assets/product-biobtbp.webp.asset.json";
import biobpbs from "@/assets/product-biobpbs.webp.asset.json";
import penetri from "@/assets/product-penetri.webp.asset.json";
import noviglueFly from "@/assets/product-noviglue-fly.webp.asset.json";

export const productImages: Record<string, string> = {
  trihb: trihb.url,
  biobtbp: biobtbp.url,
  biobpbs: biobpbs.url,
  penetri: penetri.url,
  "noviglue-fly": noviglueFly.url,
};

export function productImage(slug: string): string | undefined {
  return productImages[slug];
}

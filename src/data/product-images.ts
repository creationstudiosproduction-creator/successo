import trihb from "@/assets/product-trihb.webp.asset.json";
import biobtbp from "@/assets/product-biobtbp.webp.asset.json";
import biobpbs from "@/assets/product-biobpbs.webp.asset.json";
import penetri from "@/assets/product-penetri.webp.asset.json";
import noviglueFly from "@/assets/product-noviglue-fly.webp.asset.json";
import bonasol from "@/assets/product-bonasol.webp.asset.json";
import bonanitro from "@/assets/product-bonanitro.webp.asset.json";
import troyano from "@/assets/product-troyano.webp.asset.json";
import espartano from "@/assets/product-espartano.webp.asset.json";
import yungo from "@/assets/product-yungo.webp.asset.json";
import metaveria from "@/assets/product-metaveria-40-ew.webp.asset.json";
import sigano from "@/assets/product-sigano.webp.asset.json";
import cercopido from "@/assets/product-cercopido.webp.asset.json";
import royano from "@/assets/product-royano.webp.asset.json";

export const productImages: Record<string, string> = {
  trihb: trihb.url,
  biobtbp: biobtbp.url,
  biobpbs: biobpbs.url,
  penetri: penetri.url,
  "noviglue-fly": noviglueFly.url,
  bonasol: bonasol.url,
  bonanitro: bonanitro.url,
  troyano: troyano.url,
  espartano: espartano.url,
  yungo: yungo.url,
  "metaveria-40-ew": metaveria.url,
  sigano: sigano.url,
  cercopido: cercopido.url,
  royano: royano.url,
};

export function productImage(slug: string): string | undefined {
  return productImages[slug];
}

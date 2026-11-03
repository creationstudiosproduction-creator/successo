import { useSyncExternalStore } from "react";

export const PACK_CROPS = ["Maíz", "Café", "Aguacate", "Hortalizas", "Otro"] as const;
export type PackCrop = (typeof PACK_CROPS)[number];

/** Código de origen para identificar conversaciones que vienen de la landing web. */
export const PACK_ORIGIN_CODE = "[SSW]";

let current: PackCrop | null = null;
const listeners = new Set<() => void>();

export function setPackCrop(crop: PackCrop | null) {
  current = crop;
  listeners.forEach((l) => l());
}

export function getPackCrop() {
  return current;
}

export function usePackCrop() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => current,
    () => null,
  );
}

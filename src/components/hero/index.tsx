import { useEffect, useState } from "react";
import { HeroPicker } from "@/components/hero/HeroPicker";
import {
  HERO_VARIANTS,
  parseVariant,
  type HeroVariantId,
} from "@/components/hero/registry";
import type { HeroProps } from "@/components/hero/types";

const STORAGE_KEY = "fp-hero-variant";
const DEFAULT_VARIANT: HeroVariantId = 1;

function readVariant(): HeroVariantId {
  if (typeof window === "undefined") return DEFAULT_VARIANT;
  const fromQuery = parseVariant(new URLSearchParams(window.location.search).get("hero"));
  if (fromQuery) return fromQuery;
  try {
    return parseVariant(window.localStorage.getItem(STORAGE_KEY)) ?? DEFAULT_VARIANT;
  } catch {
    return DEFAULT_VARIANT;
  }
}

function pickerAllowed(): boolean {
  if (typeof window === "undefined") return false;
  if (import.meta.env.DEV) return true;
  return new URLSearchParams(window.location.search).has("hero");
}

/**
 * The Home hero. Six art directions live behind one switch:
 * open any page with `?hero=1` (or `?hero=2` … `?hero=6`) to preview.
 */
export function Hero(props: HeroProps) {
  const [variant, setVariant] = useState<HeroVariantId>(readVariant);
  const [pickerOpen, setPickerOpen] = useState(pickerAllowed);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, String(variant));
    } catch {
      /* private mode — the picker still works for this visit */
    }

    const url = new URL(window.location.href);
    if (url.searchParams.has("hero")) {
      url.searchParams.set("hero", String(variant));
      window.history.replaceState({}, "", url);
    }
  }, [variant]);

  const active = HERO_VARIANTS.find((item) => item.id === variant) ?? HERO_VARIANTS[0];
  const ActiveHero = active.Component;

  return (
    <>
      <ActiveHero {...props} />
      {pickerOpen ? (
        <HeroPicker
          value={variant}
          onChange={setVariant}
          onClose={() => setPickerOpen(false)}
        />
      ) : null}
    </>
  );
}

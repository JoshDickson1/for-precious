import { HeroBloom } from "@/components/hero/HeroBloom";
import { HeroGallery } from "@/components/hero/HeroGallery";
// Disabled for now — re-enable by uncommenting the import and its entry below.
// import { HeroArch } from "@/components/hero/HeroArch";
// import { HeroLetter } from "@/components/hero/HeroLetter";
// import { HeroPoster } from "@/components/hero/HeroPoster";
// import { HeroSplit } from "@/components/hero/HeroSplit";

export const HERO_VARIANTS = [
  // { id: 1, name: "Poster", Component: HeroPoster },
  // { id: 2, name: "Split", Component: HeroSplit },
  { id: 3, name: "Gallery", Component: HeroGallery },
  // { id: 4, name: "Arch", Component: HeroArch },
  { id: 5, name: "Bloom", Component: HeroBloom },
  // { id: 6, name: "Letter", Component: HeroLetter },
] as const;

export type HeroVariantId = (typeof HERO_VARIANTS)[number]["id"];

export function parseVariant(value: string | null): HeroVariantId | null {
  if (!value) return null;
  const id = Number(value);
  return HERO_VARIANTS.some((variant) => variant.id === id) ? (id as HeroVariantId) : null;
}

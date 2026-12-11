import { HeroBloom } from "@/components/hero/HeroBloom";
import type { HeroProps } from "@/components/hero/types";

export function Hero(props: HeroProps) {
  return <HeroBloom {...props} />;
}

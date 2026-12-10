import { useState } from "react";
import { ChevronLeft, ChevronRight, ChevronUp, X } from "lucide-react";
import { HERO_VARIANTS, type HeroVariantId } from "@/components/hero/registry";

export function HeroPicker({
  value,
  onChange,
  onClose,
}: {
  value: HeroVariantId;
  onChange: (id: HeroVariantId) => void;
  onClose: () => void;
}) {
  const [open, setOpen] = useState(false);
  const index = HERO_VARIANTS.findIndex((variant) => variant.id === value);
  const active = HERO_VARIANTS[index] ?? HERO_VARIANTS[0];
  const position = (index >= 0 ? index : 0) + 1;

  function step(direction: -1 | 1) {
    const next = (index + direction + HERO_VARIANTS.length) % HERO_VARIANTS.length;
    onChange(HERO_VARIANTS[next].id);
  }

  return (
    <div className="fixed bottom-20 right-3 z-[60] md:bottom-5 md:right-5">
      {open ? (
        <div className="flex items-center gap-1 rounded-full border border-white/15 bg-[#120A0F]/95 p-1.5 text-white shadow-[0_18px_50px_-18px_rgba(0,0,0,0.85)] backdrop-blur-xl">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous hero"
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setOpen(false)}
            className="min-w-[7.5rem] px-2 text-center"
            aria-label="Collapse hero picker"
          >
            <p className="font-sans text-[0.54rem] uppercase tracking-[0.24em] text-white/40">
              Hero {String(position).padStart(2, "0")} /{" "}
              {String(HERO_VARIANTS.length).padStart(2, "0")}
            </p>
            <p className="font-sans text-[0.72rem] font-medium text-white/90">
              {active.name}
            </p>
          </button>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next hero"
            className="flex h-8 w-8 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close hero picker"
            className="ml-0.5 flex h-8 w-8 items-center justify-center rounded-full text-white/35 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group flex items-center gap-2 rounded-full border border-white/15 bg-[#120A0F]/95 py-2 pl-3.5 pr-2.5 text-white shadow-[0_18px_50px_-18px_rgba(0,0,0,0.85)] backdrop-blur-xl transition-colors hover:border-white/30"
          aria-label="Open hero picker"
          title="Preview hero variants"
        >
          <span className="font-sans text-[0.58rem] font-medium uppercase tracking-[0.22em] text-white/55">
            Hero {String(position).padStart(2, "0")} / {String(HERO_VARIANTS.length).padStart(2, "0")}
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors group-hover:bg-white/15 group-hover:text-white">
            <ChevronUp className="h-3.5 w-3.5" />
          </span>
        </button>
      )}
    </div>
  );
}

import { FadeIn } from "@/components/motion/Reveal";
import { Lily } from "@/components/floral/Lily";
import { HeroEyebrow, HeroLink } from "@/components/hero/shared";
import type { HeroProps } from "@/components/hero/types";

/**
 * Variant 04 — Arch.
 * A single lit doorway, a lily inside it, and the headline kept to the right.
 * Inspired by the jewellery-house reference; no photography, no glow.
 */
export function HeroArch({ greeting, name, today, timezoneLabel, chapterCount }: HeroProps) {
  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#120A0F] text-[#FFF6F9]">
      <div className="mx-auto flex min-h-[88svh] w-full max-w-[1440px] flex-col px-5 py-6 sm:px-10 sm:py-8">
        <FadeIn delay={0.05}>
          <div className="flex items-center justify-between gap-6 border-b border-white/10 pb-4">
            <span className="font-sans text-[0.62rem] font-medium uppercase tracking-[0.3em] text-white/70">
              For Precious
            </span>
            <span className="hidden font-sans text-[0.6rem] uppercase tracking-[0.26em] text-white/40 sm:block">
              A little world, one person
            </span>
            <span className="font-sans text-[0.6rem] uppercase tracking-[0.26em] text-white/50">
              {today} · {timezoneLabel}
            </span>
          </div>
        </FadeIn>

        <div className="grid flex-1 items-center gap-12 py-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-16">
          <FadeIn delay={0.15} className="relative mx-auto w-full max-w-[420px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] border border-white/15 bg-[#1C0E16]">
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-t-[999px] border border-white/10"
              />
              <div className="absolute inset-0 flex items-end justify-center pb-8">
                <Lily size={420} animated className="h-auto w-[86%]" />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#120A0F] via-[#120A0F]/40 to-transparent" />
              <p className="absolute bottom-6 left-0 right-0 text-center font-script text-2xl text-[#FFD9E8]">
                for you, always
              </p>
            </div>
            <p className="mt-4 text-center font-sans text-[0.58rem] uppercase tracking-[0.32em] text-white/40">
              since the ninth of October
            </p>
          </FadeIn>

          <div>
            <FadeIn delay={0.1}>
              <HeroEyebrow tone="on-dark" className="text-white/50">
                {greeting} — welcome back
              </HeroEyebrow>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1 className="mt-6 max-w-[12ch] font-display text-[clamp(3.4rem,7.4vw,6.6rem)] font-light leading-[0.96] tracking-[-0.035em] text-[#FFF6F9]">
                Of love and
                <br />
                <span className="italic text-[#FFD9E8]">precious</span> things…
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="mt-6 max-w-sm text-pretty text-[0.94rem] leading-relaxed text-white/60">
                {name}, everything in here is yours. Our story, a note for today, and one
                last page I'd rather you found yourself.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
                <HeroLink to="/our-story" tone="on-dark">
                  Follow our story
                </HeroLink>
                <HeroLink to="/#today" tone="on-dark">
                  Today's little thing
                </HeroLink>
              </div>
            </FadeIn>

            <FadeIn delay={0.5}>
              <p className="mt-10 font-sans text-[0.6rem] uppercase tracking-[0.26em] text-white/35">
                {chapterCount} chapters · one page left to find
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

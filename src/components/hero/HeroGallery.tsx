import { FadeIn } from "@/components/motion/Reveal";
import { Lily, LilyMark } from "@/components/floral/Lily";
import { HeroButton, HeroEyebrow } from "@/components/hero/shared";
import type { HeroProps } from "@/components/hero/types";

/**
 * Variant 03 — Gallery.
 * Ivory, enormous quiet type, and a little negative space doing the work.
 * The gate script returns as the greeting; the serif carries her name.
 */
export function HeroGallery({ greeting, name, today, timezoneLabel, chapterCount }: HeroProps) {
  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#FBF5F1] text-[#2A151F]">
      <div className="mx-auto flex min-h-[88svh] w-full max-w-[1440px] flex-col px-5 py-6 sm:px-10 sm:py-8">
        <FadeIn delay={0.05}>
          <div className="flex items-center justify-between gap-6 border-b border-[#2A151F]/12 pb-4">
            <div className="flex items-center gap-2.5">
              <LilyMark className="h-4 w-4 text-[#9C3560]" />
              <span className="font-sans text-[0.62rem] font-medium uppercase tracking-[0.3em] text-[#2A151F]/70">
                For Precious
              </span>
            </div>
            <span className="font-sans text-[0.6rem] uppercase tracking-[0.26em] text-[#2A151F]/45">
              {today} · {timezoneLabel}
            </span>
          </div>
        </FadeIn>

        <div className="relative flex flex-1 flex-col items-center justify-center py-16 text-center sm:py-24">
          <Lily
            size={360}
            tone="line"
            strokeWidth={1.1}
            className="pointer-events-none absolute -left-16 top-8 hidden h-64 w-64 text-[#9C3560]/12 sm:block lg:-left-8 lg:h-80 lg:w-80"
          />
          <Lily
            size={320}
            tone="line"
            strokeWidth={1.1}
            className="pointer-events-none absolute -right-10 bottom-4 hidden h-56 w-56 text-[#9C3560]/10 sm:block lg:h-72 lg:w-72"
          />

          <FadeIn delay={0.1}>
            <p className="font-script text-[clamp(2.6rem,6vw,4.4rem)] leading-none text-[#9C3560]">
              {greeting.toLowerCase()},
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h1 className="mt-2 font-display text-[clamp(4.6rem,17vw,14rem)] font-light leading-[0.78] tracking-[-0.055em] text-[#2A151F]">
              {name}
              <span className="text-[#9C3560]">.</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="mx-auto mt-8 max-w-md text-pretty text-[0.95rem] leading-relaxed text-[#2A151F]/65">
              There's a little world here I made just for you — our story so far, a small
              note for today, and one page I hope you find on your own.
            </p>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <HeroButton to="/our-story" tone="on-light">
                Start with our story
              </HeroButton>
              <a
                href="#today"
                className="group inline-flex h-11 items-center gap-2 border-b border-[#2A151F]/20 pb-0.5 font-sans text-[0.84rem] font-medium text-[#2A151F]/70 transition-colors hover:border-[#9C3560] hover:text-[#9C3560]"
              >
                Today's little thing
              </a>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.5}>
          <div className="flex flex-col items-center justify-between gap-3 border-t border-[#2A151F]/12 pt-5 sm:flex-row">
            <HeroEyebrow className="text-[#2A151F]/40">
              {chapterCount} chapters so far
            </HeroEyebrow>
            <p className="font-script text-2xl text-[#9C3560]">for you, always</p>
            <HeroEyebrow className="text-[#2A151F]/40">
              one page you haven't found yet
            </HeroEyebrow>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

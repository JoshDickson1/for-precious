import { FadeIn } from "@/components/motion/Reveal";
import { HeroEyebrow, HeroLink, greetingLines } from "@/components/hero/shared";
import type { HeroProps } from "@/components/hero/types";

/**
 * Variant 01 — Poster.
 * A saturated rose field, oversized grotesk, and the gate's script for her name.
 * Inspired by the bold single-colour poster references.
 */
export function HeroPoster({ greeting, name, today, timezoneLabel, chapterCount }: HeroProps) {
  const { first, rest } = greetingLines(greeting);

  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#8E1B45] text-[#FFF6F9]">
      <div className="mx-auto flex min-h-[88svh] w-full max-w-[1440px] flex-col px-5 py-6 sm:px-10 sm:py-8">
        <FadeIn delay={0.05}>
          <div className="flex items-center justify-between gap-6 border-b border-white/15 pb-4">
            <span className="font-sans text-[0.62rem] font-medium uppercase tracking-[0.3em] text-white/70">
              For Precious
            </span>
            <span className="hidden font-sans text-[0.62rem] uppercase tracking-[0.3em] text-white/45 sm:block">
              Est. 09 · 10 · 2026
            </span>
            <span className="text-right font-sans text-[0.62rem] uppercase tracking-[0.3em] text-white/70">
              {today} · {timezoneLabel}
            </span>
          </div>
        </FadeIn>

        <div className="flex flex-1 flex-col justify-center py-14 sm:py-20">
          <FadeIn delay={0.12}>
            <HeroEyebrow tone="on-dark" className="text-white/55">
              {greeting} — she's home
            </HeroEyebrow>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h1 className="mt-6 font-sans text-[clamp(3.8rem,14.5vw,12rem)] font-bold uppercase leading-[0.8] tracking-[-0.06em] text-[#FFF6F9]">
              <span className="block">{first}</span>
              <span className="block">
                {rest}
                <span className="text-[#FFC9DE]">,</span>
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="mt-2 -rotate-2 font-script text-[clamp(4.4rem,16vw,13.5rem)] leading-[0.82] text-[#FFD9E8]">
              {name}.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.4}>
          <div className="grid gap-7 border-t border-white/15 pt-6 sm:grid-cols-[1.1fr_0.7fr_auto] sm:items-end sm:gap-10">
            <p className="max-w-sm text-pretty text-[0.92rem] leading-relaxed text-white/75">
              There's a little world here I made just for you — our story so far, a small
              note for today, and one page I hope you find on your own. Look around. I'll
              wait.
            </p>
            <p className="font-sans text-[0.6rem] uppercase leading-relaxed tracking-[0.24em] text-white/45">
              {chapterCount} chapters so far
              <br />
              one page you haven't found yet
            </p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <HeroLink to="/our-story" tone="on-dark">
                Start with our story
              </HeroLink>
              <HeroLink to="/#today" tone="on-dark">
                Today's little thing
              </HeroLink>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

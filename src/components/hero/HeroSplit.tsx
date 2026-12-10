import { FadeIn } from "@/components/motion/Reveal";
import { Lily } from "@/components/floral/Lily";
import { HeroEyebrow, HeroLink } from "@/components/hero/shared";
import type { HeroProps } from "@/components/hero/types";

/**
 * Variant 02 — Split.
 * A two-panel editorial cover: rose field on the left, deep ink on the right,
 * with the display serif running across the seam. Inspired by the crimson
 * petals reference, with the lily standing in for the photograph.
 */
export function HeroSplit({ greeting, name, today, timezoneLabel, chapterCount }: HeroProps) {
  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#150A10] text-[#FFF6F9]">
      <div className="mx-auto grid min-h-[88svh] w-full max-w-[1440px] lg:grid-cols-[1.12fr_0.88fr]">
        <div className="relative z-10 flex flex-col justify-between bg-[#9C3560] px-5 pb-8 pt-6 sm:px-10 sm:pb-10 sm:pt-8 lg:pr-10">
          <FadeIn delay={0.05}>
            <div className="flex items-center justify-between gap-6 border-b border-white/15 pb-4">
              <span className="font-sans text-[0.62rem] font-medium uppercase tracking-[0.3em] text-white/75">
                For Precious
              </span>
              <span className="font-sans text-[0.62rem] uppercase tracking-[0.26em] text-white/50">
                {today}
              </span>
            </div>
          </FadeIn>

          <div className="py-14 sm:py-20 lg:py-16">
            <FadeIn delay={0.12}>
              <HeroEyebrow tone="on-dark" className="text-white/60">
                {greeting}, {name} — {timezoneLabel}
              </HeroEyebrow>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1 className="mt-7 max-w-[13ch] font-display text-[clamp(3.4rem,8.4vw,7.6rem)] font-light leading-[0.94] tracking-[-0.035em] text-[#FFF6F9]">
                A little world,
                <br />
                made <span className="italic text-[#FFD9E8]">just</span> for
                <br />
                <span className="italic text-[#FFD9E8]">you.</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="mt-8 max-w-sm text-pretty text-[0.92rem] leading-relaxed text-white/70">
                Our story so far, a small note for today, and one page I hope you find on
                your own. Look around. I'll wait.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
                <HeroLink to="/our-story" tone="on-dark">
                  Start with our story
                </HeroLink>
                <HeroLink to="/#today" tone="on-dark">
                  Today's little thing
                </HeroLink>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.5}>
            <div className="grid gap-4 border-t border-white/15 pt-5 sm:grid-cols-2">
              <p className="text-[0.72rem] leading-relaxed text-white/55">
                In a world moving too fast, this is the one place that isn't.
              </p>
              <p className="font-sans text-[0.6rem] uppercase leading-relaxed tracking-[0.22em] text-white/45 sm:text-right">
                {chapterCount} chapters so far
                <br />
                one page left to find
              </p>
            </div>
          </FadeIn>
        </div>

        <div className="relative flex min-h-[46svh] items-end justify-center overflow-hidden bg-[#150A10] px-6 pb-10 pt-16 lg:min-h-0 lg:pb-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-10 bottom-10 rounded-t-[999px] border border-white/10 sm:inset-x-12"
          />
          <FadeIn delay={0.3} className="relative w-full max-w-[380px]">
            <p className="text-center font-sans text-[0.58rem] uppercase tracking-[0.32em] text-white/40">
              since the ninth of October
            </p>
            <Lily size={420} animated className="mx-auto mt-6 h-auto w-full max-w-[340px]" />
            <p className="mt-4 text-center font-script text-3xl text-[#FFD9E8]">
              for you, always
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

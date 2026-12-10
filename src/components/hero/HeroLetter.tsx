import { FadeIn } from "@/components/motion/Reveal";
import { Lily } from "@/components/floral/Lily";
import { HeroLink } from "@/components/hero/shared";
import type { HeroProps } from "@/components/hero/types";

/**
 * Variant 06 — Letter.
 * A quiet split cover: the intro set like a line from a letter on ivory,
 * a deep rose plate with the lily on the other side. No photography.
 */
export function HeroLetter({ greeting, name, today, timezoneLabel, chapterCount }: HeroProps) {
  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#FBF5F1] text-[#241019]">
      <div className="mx-auto grid min-h-[88svh] w-full max-w-[1440px] lg:grid-cols-[1.08fr_0.92fr]">
        <div className="flex flex-col justify-between px-5 pb-8 pt-6 sm:px-10 sm:pb-10 sm:pt-8">
          <FadeIn delay={0.05}>
            <div className="flex items-center justify-between gap-6 border-b border-[#241019]/12 pb-4">
              <span className="font-sans text-[0.62rem] font-bold uppercase tracking-[0.3em] text-[#241019]/70">
                For Precious
              </span>
              <span className="font-sans text-[0.6rem] uppercase tracking-[0.26em] text-[#241019]/45">
                {today} · {timezoneLabel}
              </span>
            </div>
          </FadeIn>

          <div className="py-14 sm:py-20 lg:py-16">
            <FadeIn delay={0.12}>
              <p className="font-sans text-[0.6rem] uppercase tracking-[0.3em] text-[#9C3560]">
                {greeting}, {name}
              </p>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1 className="mt-7 max-w-[15ch] font-display text-[clamp(2.9rem,5.6vw,5.4rem)] font-light italic leading-[1.02] tracking-[-0.03em] text-[#241019]">
                “There's a little world here I made just for you.”
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="mt-8 max-w-sm text-pretty text-[0.94rem] leading-relaxed text-[#241019]/60">
                Our story so far, a small note for today, and one page I hope you find on
                your own. Look around. I'll wait.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
                <HeroLink to="/our-story" tone="on-light">
                  Start with our story
                </HeroLink>
                <HeroLink to="/#today" tone="on-light">
                  Today's little thing
                </HeroLink>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.5}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#241019]/12 pt-5">
              <p className="font-sans text-[0.6rem] uppercase tracking-[0.24em] text-[#241019]/40">
                {chapterCount} chapters so far
              </p>
              <p className="font-script text-2xl text-[#9C3560]">Babe. Baber.</p>
            </div>
          </FadeIn>
        </div>

        <div className="relative flex min-h-[46svh] items-center justify-center overflow-hidden bg-[#8E1B45] px-6 py-14 lg:min-h-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 rounded-t-[999px] border border-white/15 sm:inset-10"
          />
          <FadeIn delay={0.3} className="relative w-full max-w-[360px]">
            <p className="text-center font-sans text-[0.56rem] uppercase tracking-[0.32em] text-white/45">
              the ninth of October
            </p>
            <Lily size={400} animated className="mx-auto mt-6 h-auto w-full max-w-[320px]" />
            <p className="mt-4 text-center font-script text-3xl text-[#FFD9E8]">
              you, always
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

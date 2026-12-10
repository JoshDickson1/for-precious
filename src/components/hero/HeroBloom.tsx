import { FadeIn } from "@/components/motion/Reveal";
import { Lily } from "@/components/floral/Lily";
import { HeroButton, HeroEyebrow } from "@/components/hero/shared";
import type { HeroProps } from "@/components/hero/types";

/**
 * Variant 05 — Bloom.
 * Big, unapologetic grotesk on ivory, with the gate script laid over it.
 * The type is the image; the lily is only a signature.
 */
export function HeroBloom({ greeting, name, today, timezoneLabel, chapterCount }: HeroProps) {
  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#F6EEE9] text-[#241019]">
      <div className="mx-auto flex min-h-[88svh] w-full max-w-[1440px] flex-col px-5 py-6 sm:px-10 sm:py-8">
        <FadeIn delay={0.05}>
          <div className="flex items-center justify-between gap-6 border-b border-[#241019]/12 pb-4">
            <span className="font-sans text-[0.62rem] font-bold uppercase tracking-[0.3em] text-[#241019]/75">
              For Precious
            </span>
            <span className="font-sans text-[0.6rem] uppercase tracking-[0.26em] text-[#241019]/45">
              {greeting} · {timezoneLabel}
            </span>
            <span className="hidden font-sans text-[0.6rem] uppercase tracking-[0.26em] text-[#241019]/45 sm:block">
              {today}
            </span>
          </div>
        </FadeIn>

        <div className="grid flex-1 items-center gap-10 py-14 lg:grid-cols-[1fr_0.42fr] lg:gap-16 lg:py-16">
          <div className="relative">
            <FadeIn delay={0.1}>
              <HeroEyebrow className="text-[#241019]/45">
                A little world — {chapterCount} chapters so far
              </HeroEyebrow>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1 className="mt-5 font-sans text-[clamp(3.6rem,12.5vw,10.5rem)] font-bold uppercase leading-[0.82] tracking-[-0.06em] text-[#241019]">
                <span className="block">A little</span>
                <span className="block">world</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="-mt-1 -rotate-2 font-script text-[clamp(3.4rem,10vw,8.2rem)] leading-[0.9] text-[#9C3560] sm:ml-[18%]">
                just for you.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="mt-9 grid gap-7 border-t border-[#241019]/12 pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
                <p className="max-w-sm text-pretty text-[0.94rem] leading-relaxed text-[#241019]/60">
                  {name}, this is our story, a note for today, and one page I hope you
                  find on your own. Stay as long as you like.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <HeroButton to="/our-story" tone="on-light">
                    Start with our story
                  </HeroButton>
                  <a
                    href="#today"
                    className="font-sans text-[0.8rem] font-medium text-[#241019]/55 underline-offset-4 transition-colors hover:text-[#9C3560] hover:underline"
                  >
                    Today
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.3} className="relative mx-auto hidden w-full max-w-[300px] lg:block">
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] border border-[#241019]/12">
              <div className="absolute inset-0 flex items-end justify-center">
                <Lily size={360} animated className="h-auto w-[92%]" />
              </div>
            </div>
            <p className="mt-4 text-center font-sans text-[0.56rem] uppercase tracking-[0.3em] text-[#241019]/40">
              since 09.10.2026
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.5}>
          <div className="flex items-center justify-between gap-4 border-t border-[#241019]/12 pt-5">
            <p className="font-sans text-[0.6rem] uppercase tracking-[0.26em] text-[#241019]/40">
              one page you haven't found yet
            </p>
            <p className="font-script text-2xl text-[#9C3560]">for you, always</p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

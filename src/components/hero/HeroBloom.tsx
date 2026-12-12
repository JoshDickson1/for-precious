import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { HeartPortrait } from "@/components/floral/HeartPortrait";
import { HeroButton, HeroEyebrow } from "@/components/hero/shared";
import type { HeroProps } from "@/components/hero/types";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function useSplashCleared() {
  const [cleared, setCleared] = useState(false);

  useEffect(() => {
    if (!document.querySelector("[data-splash]")) {
      setCleared(true);
      return;
    }

    const observer = new MutationObserver(() => {
      if (!document.querySelector("[data-splash]")) {
        setCleared(true);
        observer.disconnect();
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return cleared;
}

function BloomReveal({
  children,
  className,
  delay = 0,
  y = 18,
  blur = 6,
  scale = 1,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: number;
  scale?: number;
}) {
  const reduce = useReducedMotion();

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, scale, filter: `blur(${blur}px)` }}
      animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

function LineReveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const reduce = useReducedMotion();

  if (reduce) return <span className="block">{children}</span>;

  return (
    <span className="-mb-[0.08em] block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: "115%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.05, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Variant 05 - Bloom.
 * Big, unapologetic grotesk on ivory, with the gate script laid over it.
 * The type is the image; the lily is only a signature.
 */
export function HeroBloom({ name, chapterCount }: HeroProps) {
  const splashCleared = useSplashCleared();
  const reduce = useReducedMotion();

  return (
    <section
      data-hero
      className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#F6EEE9] text-[#241019]"
    >
      <div
        key={splashCleared ? "ready" : "pending"}
        className={`mx-auto flex min-h-[88svh] w-full max-w-[1440px] flex-col px-5 pb-6 pt-20 sm:px-10 sm:pb-8 sm:pt-24 ${
          splashCleared ? "" : "invisible"
        }`}
      >
        <div className="grid flex-1 items-center gap-10 py-8 sm:py-10 lg:grid-cols-[1fr_0.62fr] lg:gap-14 lg:py-12">
          <div className="relative">
            <BloomReveal delay={0.05} y={8} blur={3}>
              <HeroEyebrow className="text-[#241019]/45">
                A little world - {chapterCount} chapters so far
              </HeroEyebrow>
            </BloomReveal>

            <BloomReveal delay={0.1} y={0} blur={9}>
              <h1 className="mt-5 font-sans text-[clamp(3.6rem,12.5vw,10.5rem)] font-bold uppercase leading-[0.82] tracking-[-0.06em] text-[#241019]">
                <LineReveal delay={0.18}>A little</LineReveal>
                <LineReveal delay={0.29}>world</LineReveal>
              </h1>
            </BloomReveal>

            <BloomReveal delay={0.44} y={22} blur={8}>
              <motion.p
                initial={reduce ? false : { clipPath: "inset(-12% 100% -12% 0)" }}
                animate={{ clipPath: "inset(-12% 0% -12% 0)" }}
                transition={{
                  duration: reduce ? 0 : 1.7,
                  delay: reduce ? 0 : 0.95,
                  ease: [0.65, 0, 0.35, 1],
                }}
                className="-mt-1 -rotate-2 font-script text-[clamp(3.4rem,10vw,8.2rem)] leading-[0.9] text-[#9C3560] sm:ml-[18%]"
              >
                just for you.
              </motion.p>
            </BloomReveal>

            <BloomReveal
              delay={0.38}
              y={16}
              blur={6}
              scale={0.95}
              className="mx-auto mt-8 w-full max-w-[340px] lg:hidden"
            >
              <HeartPortrait />
            </BloomReveal>

            <BloomReveal delay={0.54} y={14} blur={4}>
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
            </BloomReveal>
          </div>

          <BloomReveal
            delay={0.32}
            y={0}
            blur={6}
            scale={0.95}
            className="relative mx-auto hidden w-full max-w-[460px] lg:block"
          >
            <HeartPortrait />
            <p className="mt-5 text-center font-sans text-[0.56rem] uppercase tracking-[0.3em] text-[#241019]/40">
              since 09.10.2026
            </p>
          </BloomReveal>
        </div>

        <BloomReveal delay={0.66} y={12} blur={3}>
          <div className="flex items-center justify-between gap-4 border-t border-[#241019]/12 pt-5">
            <p className="font-sans text-[0.6rem] uppercase tracking-[0.26em] text-[#241019]/40">
              one page you haven't found yet
            </p>
            <p className="font-script text-2xl text-[#9C3560]">for you, always</p>
          </div>
        </BloomReveal>
      </div>
    </section>
  );
}

import { Heart } from "lucide-react";
import { LilyMark } from "@/components/floral/Lily";
import { VaporCountUp } from "@/components/VaporCountUp";
import { site } from "@/config/site";

export function Countdown() {
  return (
    <section
      aria-label={`Time since October 30 with ${site.her.name}`}
      className="paper relative isolate overflow-hidden rounded-[2rem] border border-rose-soft/30 bg-[radial-gradient(120%_130%_at_12%_0%,#FFF1F8_0%,#FFE2F0_34%,#FFF9FC_68%,#FFFFFF_100%)] px-5 py-12 text-center shadow-[0_40px_120px_-46px_rgba(194,0,95,0.55)] sm:px-10 sm:py-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.55)_0%,transparent_38%,rgba(255,46,154,0.06)_100%)]" />
      <div className="pointer-events-none absolute -left-16 top-12 h-56 w-56 rounded-full bg-rose/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-14 bottom-8 h-64 w-64 rounded-full bg-blush-strong/40 blur-3xl" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-white to-transparent" />

      <Heart className="pointer-events-none absolute left-[8%] top-[18%] h-5 w-5 rotate-[-18deg] fill-rose/20 text-rose/20 sm:h-7 sm:w-7" />
      <Heart className="pointer-events-none absolute right-[10%] top-[26%] h-3.5 w-3.5 rotate-12 fill-rose-deep/15 text-rose-deep/15 sm:h-5 sm:w-5" />
      <Heart className="pointer-events-none absolute bottom-[15%] left-[16%] h-3 w-3 rotate-6 fill-rose-deep/10 text-rose-deep/10" />
      <LilyMark className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 text-rose-deep/[0.06] sm:h-64 sm:w-64" />
      <LilyMark className="pointer-events-none absolute -bottom-12 -left-10 h-40 w-40 rotate-12 text-rose/[0.05] sm:h-52 sm:w-52" />

      <div className="relative mx-auto flex max-w-3xl flex-col items-center">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-rose-soft/45 bg-white/60 px-4 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_24px_-16px_rgba(194,0,95,0.5)] backdrop-blur-md">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-rose-deep" />
          </span>
          <span className="font-sans text-[0.6rem] font-semibold uppercase tracking-[0.32em] text-rose-deep">
            Since October 30
          </span>
        </div>

        <p className="mt-6 font-script text-[clamp(1.7rem,5vw,2.9rem)] leading-none text-rose-deep">
          the day you said yes
        </p>
        <h2 className="mt-3 max-w-2xl bg-gradient-to-br from-[#76003B] via-rose-deep to-rose bg-clip-text font-display text-[clamp(2.05rem,5.6vw,3.7rem)] leading-[1.02] tracking-[-0.03em] text-balance text-transparent">
          Every second since has been ours.
        </h2>
        <p className="mt-4 max-w-md text-pretty text-[0.9rem] leading-relaxed text-rose-deep/70 sm:text-[0.98rem]">
          No more counting down. Just the two of us, adding time.
        </p>

        <div className="relative mt-10 w-full overflow-hidden rounded-[1.6rem] border border-rose-soft/25 bg-white/35 px-2 py-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),inset_0_-20px_50px_-30px_rgba(194,0,95,0.25),0_28px_70px_-40px_rgba(255,46,154,0.55)] backdrop-blur-sm sm:px-8 sm:py-10">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-28 w-2/3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose/10 blur-3xl sm:h-36" />
          <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-rose/55 to-transparent" />
          <div className="pointer-events-none absolute inset-x-14 bottom-0 h-px bg-gradient-to-r from-transparent via-rose/35 to-transparent" />
          <VaporCountUp startDate={site.countdown.startedAt} className="mx-auto" />
        </div>

        <p className="mt-7 max-w-sm font-display text-lg italic leading-snug text-rose-deep/80 sm:text-xl">
          {site.countdown.caption}
        </p>
      </div>
    </section>
  );
}

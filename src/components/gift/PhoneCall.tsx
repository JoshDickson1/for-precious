import { useCallback, useEffect, useRef, useState } from "react";
import { Heart, Phone, PhoneOff } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type Status = "idle" | "talking" | "done";

const LABEL: Record<Status, string> = {
  idle: "Incoming call",
  talking: "On call",
  done: "Call ended",
};

function formatDuration(total: number) {
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export function PhoneCall() {
  const [status, setStatus] = useState<Status>("idle");
  const [seconds, setSeconds] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stop = useCallback((next: "idle" | "done") => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setSeconds(0);
    setStatus(next);
  }, []);

  const answer = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    setSeconds(0);
    setStatus("talking");
    void audio.play().catch(() => setStatus("done"));
  }, []);

  useEffect(
    () => () => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.pause();
      audio.currentTime = 0;
    },
    [],
  );

  return (
    <div className="relative flex min-h-[175px] flex-col items-center justify-center overflow-hidden rounded-[1.75rem] bg-[radial-gradient(130%_150%_at_18%_0%,#FFE6F3_0%,#FFB3D6_36%,#FF77B3_70%,#FF4697_100%)] px-3 py-5 shadow-[0_30px_80px_-44px_rgba(194,0,95,0.7)] sm:min-h-[210px] sm:px-8 sm:py-8">
      <audio
        ref={audioRef}
        src="/papi-call.ogg"
        preload="auto"
        onTimeUpdate={(event) =>
          setSeconds(Math.floor(event.currentTarget.currentTime))
        }
        onEnded={() => {
          setSeconds(0);
          setStatus("done");
        }}
        className="hidden"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.42),transparent_38%,rgba(91,0,44,0.16))]" />
        <div className="absolute left-1/2 top-1/2 h-40 w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30 blur-3xl" />
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/35 blur-2xl" />
        <div className="absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-rose-deep/15 blur-2xl" />
        <Heart className="absolute left-[9%] top-[26%] h-12 w-12 -rotate-12 fill-white/25 text-white/25 sm:h-20 sm:w-20" />
        <Heart className="absolute right-[8%] top-[10%] h-8 w-8 rotate-12 fill-white/20 text-white/20 sm:bottom-[14%] sm:right-[10%] sm:top-auto sm:h-12 sm:w-12" />
      </div>

      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        style={{
          background:
            "radial-gradient(130% 150% at 18% 0%, #262626 0%, #0A0A0A 48%, #000000 100%)",
        }}
        className={cn(
          "relative z-10 flex w-full items-center gap-3 overflow-hidden rounded-full border border-white/10 px-4 py-3.5 text-white shadow-[0_30px_70px_-24px_rgba(0,0,0,0.6)] sm:gap-4 sm:px-5 sm:py-4",
          status === "talking" ? "max-w-[560px]" : "max-w-[480px]",
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />

        <div className="relative shrink-0">
          {status === "idle" ? (
            <span className="absolute inset-0 animate-ping rounded-full bg-success/25" />
          ) : null}
          <img
            src="/caller.jpg"
            alt="Papi"
            className={cn(
              "relative h-11 w-11 rounded-full object-cover ring-2 ring-white/15 sm:h-12 sm:w-12",
              status === "idle" && "gift-ring",
            )}
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-sans text-[0.56rem] font-medium uppercase tracking-[0.2em] text-white/50">
            {LABEL[status]}
          </p>
          <p className="truncate font-sans text-[1.15rem] font-semibold leading-tight sm:text-[1.35rem]">
            Papi
          </p>
          {status === "talking" ? (
            <p className="mt-0.5 font-sans text-[0.62rem] tabular-nums tracking-[0.12em] text-white/45">
              {formatDuration(seconds)}
            </p>
          ) : null}
        </div>

        {status === "talking" ? (
          <div
            className="hidden h-8 items-center gap-[3px] sm:flex"
            aria-hidden="true"
          >
            {Array.from({ length: 9 }).map((_, index) => (
              <span
                key={index}
                style={{
                  height: `${7 + (index % 4) * 4}px`,
                  animationDelay: `${index * 0.05}s`,
                }}
                className="gift-wave w-[3px] rounded-full bg-rose-soft/80"
              />
            ))}
          </div>
        ) : null}

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {status === "idle" ? (
            <>
              <button
                type="button"
                onClick={() => stop("done")}
                aria-label="Decline the call"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FF3B30] text-white shadow-[0_10px_24px_-10px_rgba(255,59,48,0.9)] transition-transform duration-300 ease-silk hover:scale-105 active:scale-95 sm:h-12 sm:w-12"
              >
                <PhoneOff className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={answer}
                aria-label="Answer the call"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-[#34C759] text-white shadow-[0_10px_24px_-10px_rgba(52,199,89,0.9)] transition-transform duration-300 ease-silk hover:scale-105 active:scale-95 sm:h-12 sm:w-12"
              >
                <Phone className="h-5 w-5" />
              </button>
            </>
          ) : status === "talking" ? (
            <button
              type="button"
              onClick={() => stop("done")}
              aria-label="End the call"
              className="flex h-11 items-center gap-1.5 rounded-full bg-[#FF3B30] px-4 text-white shadow-[0_10px_24px_-10px_rgba(255,59,48,0.9)] transition-transform duration-300 ease-silk hover:scale-[1.03] active:scale-95 sm:h-12"
            >
              <PhoneOff className="h-4 w-4" />
              <span className="hidden text-[0.72rem] font-semibold sm:inline">
                End
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={answer}
              className="h-11 rounded-full bg-white/10 px-4 font-sans text-[0.75rem] font-semibold text-white ring-1 ring-white/15 transition-colors hover:bg-white/20 sm:h-12"
            >
              Call again
            </button>
          )}
        </div>
      </motion.div>

      <p className="relative z-10 mt-3 text-center font-sans text-[0.64rem] uppercase tracking-[0.22em] text-white/85 sm:mt-4">
        A voice note, just for you.
      </p>

      <style>{`
        @keyframes gift-ring { 0% { box-shadow: 0 0 0 0 rgba(52,199,89,0.55); } 100% { box-shadow: 0 0 0 14px rgba(52,199,89,0); } }
        .gift-ring { animation: gift-ring 1.5s ease-out infinite; }
        @keyframes gift-wave { from { transform: scaleY(0.35); } to { transform: scaleY(1); } }
        .gift-wave { animation: gift-wave 0.7s ease-in-out infinite alternate; }
      `}</style>
    </div>
  );
}

export default PhoneCall;

import { useCallback, useEffect, useRef, useState } from "react";
import { Phone, PhoneOff } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const NOTES = [
  392, 494, 587, 659, 587, 494, 440, 523, 659, 784, 659, 587, 494, 587, 392,
];

const NOTE_SPACING = 450;
const DURATION = (NOTES.length - 1) * NOTE_SPACING + 1600;

type Status = "idle" | "talking" | "done";

const LABEL: Record<Status, string> = {
  idle: "Incoming call",
  talking: "On call",
  done: "Call ended",
};

export function PhoneCall() {
  const [status, setStatus] = useState<Status>("idle");
  const [seconds, setSeconds] = useState(0);
  const contextRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  const stop = useCallback((next: "idle" | "done") => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const context = contextRef.current;
    contextRef.current = null;
    if (context) void context.close();
    setStatus(next);
  }, []);

  const answer = useCallback(() => {
    if (contextRef.current) return;

    const Ctx = window.AudioContext;
    if (!Ctx) {
      setStatus("talking");
      timerRef.current = window.setTimeout(() => stop("done"), DURATION);
      return;
    }

    const context = new Ctx();
    contextRef.current = context;
    const start = context.currentTime + 0.05;

    NOTES.forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const at = start + index * (NOTE_SPACING / 1000);
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.16, at + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.9);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(at);
      oscillator.stop(at + 1);
    });

    setStatus("talking");
    timerRef.current = window.setTimeout(() => stop("done"), DURATION);
  }, [stop]);

  useEffect(() => {
    if (status !== "talking") {
      setSeconds(0);
      return;
    }
    const interval = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(interval);
  }, [status]);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      const context = contextRef.current;
      if (context) void context.close();
    },
    [],
  );

  return (
    <div className="relative flex min-h-[280px] flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-[linear-gradient(160deg,#FFF8FB_0%,#FDEBF4_48%,#FADAE9_100%)] px-4 py-14 sm:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-44 w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose/10 blur-3xl" />
        <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/45 blur-2xl" />
        <div className="absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-white/35 blur-2xl" />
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
              0:{String(seconds).padStart(2, "0")}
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

      <p className="relative z-10 mt-5 text-center font-sans text-[0.64rem] uppercase tracking-[0.22em] text-ink-muted/65">
        A short ring, just for you.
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

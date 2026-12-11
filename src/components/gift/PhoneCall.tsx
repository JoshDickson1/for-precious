import { useCallback, useEffect, useRef, useState } from "react";
import { Phone, PhoneOff } from "lucide-react";
import { cn } from "@/lib/utils";

const NOTES = [
  392, 494, 587, 659, 587, 494, 440, 523, 659, 784, 659, 587, 494, 587, 392,
];

const NOTE_SPACING = 450;
const DURATION = (NOTES.length - 1) * NOTE_SPACING + 1600;

type Status = "idle" | "talking" | "done";

const LABEL: Record<Status, string> = {
  idle: "calling you…",
  talking: "on call",
  done: "call ended",
};

export function PhoneCall() {
  const [status, setStatus] = useState<Status>("idle");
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

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      const context = contextRef.current;
      if (context) void context.close();
    },
    [],
  );

  return (
    <div className="relative mx-auto w-full max-w-xl overflow-hidden rounded-[2rem] bg-[#16060E] px-4 py-10 sm:px-8 sm:py-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(130%_120%_at_10%_0%,#FF2E9A_0%,rgba(194,0,95,0.5)_40%,transparent_68%),radial-gradient(90%_90%_at_100%_100%,#C2005F_0%,transparent_62%),linear-gradient(160deg,#2A0716_0%,#0B0508_100%)]" />
        <div className="absolute -left-20 -top-16 h-72 w-72 rounded-full bg-rose/35 blur-3xl" />
        <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-rose-deep/40 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-md overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-6 text-left text-white shadow-[0_34px_90px_-34px_rgba(0,0,0,0.85)] backdrop-blur-2xl sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
        />

        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-[0.58rem] font-semibold uppercase tracking-[0.28em] text-white/85">
              Incoming call
            </p>
            <p className="mt-1 text-[0.55rem] uppercase tracking-[0.24em] text-white/40">
              glass, for you
            </p>
          </div>
          <p className="text-[0.55rem] uppercase tracking-[0.24em] text-white/50">
            For Precious
          </p>
        </div>

        <p className="mt-10 max-w-[11ch] font-sans text-[clamp(2.2rem,6vw,3.1rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-white">
          Pick up, Baber.
        </p>

        <div className="mt-9 flex flex-col items-center gap-3">
          <img
            src="/caller.jpg"
            alt="Papi"
            className={cn(
              "h-24 w-24 rounded-full border border-white/25 object-cover",
              status === "idle" && "gift-ring",
            )}
          />
          <p className="font-display text-2xl text-white">Papi</p>
          <p className="text-[0.66rem] uppercase tracking-[0.26em] text-white/55">
            {LABEL[status]}
          </p>

          <div className="mt-1 flex h-11 items-center gap-[3px]" aria-hidden="true">
            {Array.from({ length: 22 }).map((_, index) => (
              <span
                key={index}
                style={{
                  height: `${8 + (index % 5) * 4}px`,
                  animationDelay: `${index * 0.04}s`,
                }}
                className={cn(
                  "w-[3px] rounded-full bg-rose-soft/80",
                  status === "talking" && "gift-wave",
                )}
              />
            ))}
          </div>

          <div className="mt-4 flex min-h-16 items-center justify-center">
            {status === "idle" ? (
              <button
                type="button"
                onClick={answer}
                aria-label="Answer the call"
                className="flex h-16 w-16 items-center justify-center rounded-full bg-success text-on-accent shadow-[0_18px_40px_-12px_rgba(15,157,107,0.8)] transition-transform duration-300 ease-silk hover:scale-105"
              >
                <Phone className="h-6 w-6" />
              </button>
            ) : null}

            {status === "talking" ? (
              <button
                type="button"
                onClick={() => stop("done")}
                aria-label="End the call"
                className="flex h-16 w-16 items-center justify-center rounded-full bg-error text-on-accent shadow-[0_18px_40px_-12px_rgba(217,45,78,0.8)] transition-transform duration-300 ease-silk hover:scale-105"
              >
                <PhoneOff className="h-6 w-6" />
              </button>
            ) : null}

            {status === "done" ? (
              <button
                type="button"
                onClick={answer}
                className="rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-[0.8rem] font-medium text-white backdrop-blur-md transition-colors hover:bg-white/20"
              >
                Call again
              </button>
            ) : null}
          </div>
        </div>

        <p className="mt-4 text-center text-[0.7rem] leading-relaxed text-white/45">
          A short tune for now — the real recording is coming.
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-[0.52rem] uppercase tracking-[0.22em] text-white/35">
          <span>tap the green button</span>
          <span>always, Papi</span>
        </div>
      </div>

      <style>{`
        @keyframes gift-ring { 0% { box-shadow: 0 0 0 0 rgba(255,46,154,0.5); } 100% { box-shadow: 0 0 0 22px rgba(255,46,154,0); } }
        .gift-ring { animation: gift-ring 1.4s ease-out infinite; }
        @keyframes gift-wave { from { transform: scaleY(0.3); } to { transform: scaleY(1); } }
        .gift-wave { animation: gift-wave 0.7s ease-in-out infinite alternate; }
      `}</style>
    </div>
  );
}

export default PhoneCall;

import { useState } from "react";
import { Gift, RotateCcw } from "lucide-react";
import { fireConfetti } from "@/lib/confetti";
import { cn } from "@/lib/utils";

const GIFTS = [
  { emoji: "👗", name: "A new gown", note: "For my beautiful girl" },
  { emoji: "📱", name: "₦10k airtime", note: "So you can call me" },
  { emoji: "🍔", name: "Food delivery", note: "Order your cravings" },
] as const;

const NOTE =
  "Precious, whatever you picked, spoiling you is my favorite part. I love you ♥";

const OPEN_LEFT = ["2%", "35%", "68%"] as const;

function GiftBoxArt({ opened }: { opened: boolean }) {
  return (
    <svg
      viewBox="0 0 360 320"
      aria-hidden="true"
      className="absolute inset-0 z-20 h-full w-full"
    >
      <defs>
        <linearGradient id="gb-box" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#FFDCE9" />
          <stop offset="0.5" stopColor="#FCB8D1" />
          <stop offset="1" stopColor="#EE8FB4" />
        </linearGradient>
        <linearGradient id="gb-lid-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFEAF3" />
          <stop offset="1" stopColor="#FFC7DC" />
        </linearGradient>
        <linearGradient id="gb-lid-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFD6E5" />
          <stop offset="1" stopColor="#F3A0C1" />
        </linearGradient>
        <linearGradient id="gb-ribbon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8F3600" />
          <stop offset="0.16" stopColor="#E86A05" />
          <stop offset="0.34" stopColor="#FFC78C" />
          <stop offset="0.5" stopColor="#FF9A3C" />
          <stop offset="0.68" stopColor="#D65A00" />
          <stop offset="0.86" stopColor="#A64200" />
          <stop offset="1" stopColor="#7A2E00" />
        </linearGradient>
        <linearGradient id="gb-ribbon-top" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#B44A00" />
          <stop offset="0.3" stopColor="#FF9A3C" />
          <stop offset="0.52" stopColor="#FFE0B8" />
          <stop offset="0.74" stopColor="#F47B20" />
          <stop offset="1" stopColor="#9E3A00" />
        </linearGradient>
        <linearGradient id="gb-bow" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFB768" />
          <stop offset="0.3" stopColor="#F47B20" />
          <stop offset="0.55" stopColor="#FFE0B8" />
          <stop offset="0.78" stopColor="#E66A0A" />
          <stop offset="1" stopColor="#A63F00" />
        </linearGradient>
        <filter id="gb-blur" x="-30%" y="-60%" width="160%" height="220%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="gb-bow-shadow" x="-35%" y="-35%" width="170%" height="180%">
          <feDropShadow
            dx="0"
            dy="6"
            stdDeviation="5"
            floodColor="#5A0027"
            floodOpacity="0.4"
          />
        </filter>
      </defs>

      <ellipse
        cx="180"
        cy="296"
        rx="126"
        ry="15"
        fill="#7A0038"
        opacity="0.42"
        filter="url(#gb-blur)"
      />

      <path
        d="M64 196H296V286C296 293 291 298 284 298H76C69 298 64 293 64 286Z"
        fill="url(#gb-box)"
      />
      <path
        d="M64 196H118L102 298H76C69 298 64 293 64 286Z"
        fill="#FFFFFF"
        opacity="0.1"
      />
      <path
        d="M252 196H296V286C296 293 291 298 284 298H264Z"
        fill="#7A0038"
        opacity="0.1"
      />
      <path
        d="M64 266H296V286C296 293 291 298 284 298H76C69 298 64 293 64 286Z"
        fill="#8A0040"
        opacity="0.12"
      />

      <rect x="162" y="196" width="36" height="102" fill="url(#gb-ribbon)" />
      <rect x="162" y="196" width="4" height="102" fill="#7A2E00" opacity="0.35" />
      <rect x="194" y="196" width="4" height="102" fill="#7A2E00" opacity="0.28" />
      <rect x="176" y="196" width="5" height="102" fill="#FFE3BF" opacity="0.35" />
      <text
        x="180"
        y="256"
        textAnchor="middle"
        transform="rotate(-90 180 256)"
        fontFamily="'DM Sans', system-ui, sans-serif"
        fontSize="7.5"
        fontWeight="700"
        letterSpacing="2.2"
        fill="#7A2E00"
        opacity="0.45"
      >
        FOR PRECIOUS
      </text>

      <g
        className={cn(
          "gift-lid",
          opened && "gift-lid-open",
        )}
      >
        <path d="M52 178L78 150H282L308 178Z" fill="url(#gb-lid-top)" />
        <path d="M78 150H282L300 172H60Z" fill="#FFFFFF" opacity="0.12" />
        <rect
          x="52"
          y="178"
          width="256"
          height="20"
          rx="4"
          fill="url(#gb-lid-front)"
        />
        <rect
          x="52"
          y="178"
          width="256"
          height="2.5"
          rx="1.25"
          fill="#FFFFFF"
          opacity="0.35"
        />

        <path d="M168 150H192L198 178H162Z" fill="url(#gb-ribbon-top)" />
        <rect x="162" y="178" width="36" height="20" fill="url(#gb-ribbon)" />
        <rect x="162" y="178" width="4" height="20" fill="#7A2E00" opacity="0.3" />

        <g filter="url(#gb-bow-shadow)">
          <path
            d="M172 160C160 186 136 210 112 226L126 232L118 246C146 228 170 200 182 174Z"
            fill="url(#gb-bow)"
            stroke="#8A3400"
            strokeWidth="0.8"
          />
          <path
            d="M188 160C200 186 224 210 248 226L234 232L242 246C214 228 190 200 178 174Z"
            fill="url(#gb-bow)"
            stroke="#8A3400"
            strokeWidth="0.8"
          />
          <path
            d="M176 166C166 190 146 208 128 220"
            fill="none"
            stroke="#FFD9AE"
            strokeWidth="2"
            opacity="0.45"
          />
          <path
            d="M184 166C194 190 214 208 232 220"
            fill="none"
            stroke="#FFD9AE"
            strokeWidth="2"
            opacity="0.45"
          />

          <path
            d="M174 156C150 122 104 120 100 144C96 166 138 174 174 156Z"
            fill="url(#gb-bow)"
            stroke="#8A3400"
            strokeWidth="1.1"
          />
          <path
            d="M186 156C210 122 256 120 260 144C264 166 222 174 186 156Z"
            fill="url(#gb-bow)"
            stroke="#8A3400"
            strokeWidth="1.1"
          />
          <path
            d="M168 154C148 132 120 130 112 144"
            fill="none"
            stroke="#8A3400"
            strokeWidth="1.4"
            opacity="0.35"
          />
          <path
            d="M192 154C212 132 240 130 248 144"
            fill="none"
            stroke="#8A3400"
            strokeWidth="1.4"
            opacity="0.35"
          />
          <path
            d="M166 148C148 124 116 124 108 140"
            fill="none"
            stroke="#FFE3BF"
            strokeWidth="1.6"
            opacity="0.5"
          />
          <path
            d="M194 148C212 124 244 124 252 140"
            fill="none"
            stroke="#FFE3BF"
            strokeWidth="1.6"
            opacity="0.5"
          />

          <ellipse
            cx="180"
            cy="158"
            rx="14"
            ry="11"
            fill="url(#gb-bow)"
            stroke="#8A3400"
            strokeWidth="0.8"
          />
          <ellipse cx="176" cy="154" rx="6" ry="4" fill="#FFE3BF" opacity="0.5" />
        </g>
      </g>

      <style>{`
        .gift-lid {
          transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.65s ease;
          transform-box: fill-box;
          transform-origin: 50% 68%;
        }
        .gift-lid-open {
          transform: translateY(-58px) rotate(-8deg);
          opacity: 0;
        }
      `}</style>
    </svg>
  );
}

export function GiftBox() {
  const [opened, setOpened] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const [othersRevealed, setOthersRevealed] = useState(false);
  const [shared, setShared] = useState("");

  function pick(index: number, element: HTMLElement) {
    if (!opened || picked !== null) return;
    setPicked(index);
    const rect = element.getBoundingClientRect();
    fireConfetti({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
    window.setTimeout(() => setOthersRevealed(true), 1600);
  }

  async function sharePick() {
    if (picked === null) return;
    const text = `I picked the ${GIFTS[picked].name} ♥`;
    try {
      await navigator.share({ text });
      return;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setShared("Copied — now paste it to me");
    } catch {
      setShared(text);
    }
  }

  function reset() {
    setOpened(false);
    setPicked(null);
    setOthersRevealed(false);
    setShared("");
  }

  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-[#E4007C] px-4 pb-10 pt-11 text-center text-white sm:px-10 sm:pb-14 sm:pt-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_74%,rgba(255,255,255,0.2),transparent_56%)]"
      />

      <div
        aria-hidden="true"
        className="absolute right-6 top-24 hidden h-24 w-24 rotate-[-9deg] place-items-center rounded-full bg-[#F58220] font-sans text-[0.6rem] font-bold uppercase leading-tight tracking-[0.08em] text-white shadow-[0_16px_32px_-14px_rgba(0,0,0,0.55)] md:grid"
      >
        choose
        <br />
        from 3
      </div>

      <div className="relative mx-auto max-w-xl">
        <p className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-white/55">
          03 — Your mystery gift
        </p>
        <span className="mt-4 inline-flex items-center rounded-full bg-white px-4 py-1.5 font-sans text-[0.56rem] font-bold uppercase tracking-[0.18em] text-[#E4007C] shadow-sm">
          One pick only
        </span>
        <h2 className="mt-5 font-sans text-[clamp(2.5rem,8vw,4rem)] font-bold leading-[0.92] tracking-[-0.05em] text-white">
          free mystery gift
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-[0.94rem] font-medium leading-relaxed text-white/85">
          with all my love, just for you.
        </p>
        <p className="mx-auto mt-2 max-w-sm text-[0.72rem] leading-relaxed text-white/45">
          No purchase needed. One pick only — no cheating, Precious.
        </p>
      </div>

      <div className="relative mx-auto mt-8 w-full max-w-[430px]">
        <div className="relative aspect-[360/320]">
          {GIFTS.map((gift, index) => {
            const isPicked = picked === index;
            const revealed = isPicked || (othersRevealed && picked !== null);

            let left = "35%";
            let top = "56%";
            let scale = 0.78;
            let opacity = 0;
            if (opened) {
              left = OPEN_LEFT[index];
              top = "0%";
              scale = 1;
              opacity = 1;
            }
            if (picked !== null) {
              top = "0%";
              if (isPicked) {
                left = "35%";
                scale = 1.14;
                opacity = 1;
              } else {
                left = index < picked ? "2%" : "68%";
                scale = 0.9;
                opacity = 0.62;
              }
            }

            return (
              <button
                key={gift.name}
                type="button"
                aria-label={
                  opened
                    ? revealed
                      ? gift.name
                      : `Mystery card ${index + 1}`
                    : "Mystery card"
                }
                onClick={(event) => pick(index, event.currentTarget)}
                style={{
                  left,
                  top,
                  transform: `scale(${scale})`,
                  opacity,
                  zIndex: isPicked ? 30 : 10,
                }}
                className={cn(
                  "absolute h-[46%] w-[30%] [perspective:700px] transition-[top,left,transform,opacity] duration-700 ease-silk",
                  opened && picked === null ? "cursor-pointer" : "cursor-default",
                )}
              >
                <span
                  className={cn(
                    "relative block h-full w-full [transform-style:preserve-3d] transition-transform duration-700 ease-silk",
                    revealed && "[transform:rotateY(180deg)]",
                  )}
                >
                  <span className="absolute inset-0 flex items-center justify-center overflow-hidden rounded-xl bg-[linear-gradient(90deg,transparent_42%,#b45300_42%,#ff9a3c_44%,#ffd2a0_50%,#ff9a3c_56%,#b45300_58%,transparent_58%),linear-gradient(160deg,#ffd4e4_0%,#f591b7_100%)] text-[2.7rem] font-bold text-white shadow-[0_18px_44px_-16px_rgba(0,0,0,0.5)] [backface-visibility:hidden]">
                    <span className="drop-shadow-[0_2px_4px_rgba(140,0,60,0.5)]">
                      ?
                    </span>
                  </span>
                  <span className="absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-xl border-[3px] border-[#f47b20] bg-white px-1.5 text-center text-rose-deep shadow-lift [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <span className="text-[1.9rem] leading-none">
                      {gift.emoji}
                    </span>
                    <span className="text-[0.7rem] font-semibold leading-tight">
                      {gift.name}
                    </span>
                    <span className="text-[0.52rem] leading-tight text-ink-muted">
                      {gift.note}
                    </span>
                  </span>
                </span>
              </button>
            );
          })}

          <GiftBoxArt opened={opened} />
        </div>

        <div className="relative mt-7">
          {!opened ? (
            <>
              <button
                type="button"
                onClick={() => setOpened(true)}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 font-sans text-[0.86rem] font-semibold text-[#E4007C] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.5)] transition-transform duration-300 ease-silk hover:-translate-y-0.5"
              >
                <Gift className="h-4 w-4" />
                Open the gift
              </button>
              <p className="mt-3 text-[0.66rem] uppercase tracking-[0.22em] text-white/60">
                One pick only. No cheating, Precious.
              </p>
            </>
          ) : picked === null ? (
            <p className="text-[0.72rem] uppercase tracking-[0.22em] text-white/80">
              Pick one, Precious. Choose carefully…
            </p>
          ) : (
            <div className="mx-auto max-w-sm">
              <p className="font-sans text-[1.15rem] font-semibold text-white">
                You got: {GIFTS[picked].name}!
              </p>
              <p className="mt-2 text-pretty text-[0.86rem] leading-relaxed text-white/75">
                {NOTE}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={sharePick}
                  className="rounded-full bg-white px-5 py-2.5 font-sans text-[0.8rem] font-semibold text-[#E4007C] transition-transform duration-300 ease-silk hover:-translate-y-0.5"
                >
                  Send my pick
                </button>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/35 px-5 py-2.5 font-sans text-[0.8rem] font-medium text-white transition-colors hover:bg-white/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Start again
                </button>
              </div>
              {shared ? (
                <p className="mt-3 text-[0.78rem] leading-relaxed text-white/85">
                  {shared}
                </p>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default GiftBox;

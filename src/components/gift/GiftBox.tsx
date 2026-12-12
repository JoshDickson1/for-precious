import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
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

type Phase = "closed" | "shaking" | "open";

/* ------------------------------------------------------------------ */
/* A real 3D box built from CSS planes.                                */
/* Every length is in cqw (1% of the stage width) so it scales exactly. */
/* ------------------------------------------------------------------ */

const CAM_X = -20; // look down at the box
const CAM_Y = -30; // turn it so the front and one side both show
// cards cancel the camera rotation so their text stays flat and readable
const FACE = `rotateY(${-CAM_Y}deg) rotateX(${-CAM_X}deg)`;

const DIMS = {
  "--W": "46cqw",
  "--D": "46cqw",
  "--H": "27cqw",
  "--LH": "9.5cqw",
  "--WL": "49.4cqw",
  "--DL": "49.4cqw",
  "--R": "7cqw",
  "--CW": "25cqw",
  "--CH": "35cqw",
} as CSSProperties;

const RIBBON =
  "linear-gradient(90deg,#8C3300 0%,#D9620F 16%,#FFB874 38%,#FF9A3C 52%,#DD6208 76%,#8A3200 100%)";

// paper shading: light comes from the upper left
const PAPER = {
  front: "linear-gradient(180deg,#FBCADC 0%,#F2A6C5 100%)",
  right: "linear-gradient(90deg,#E48BB1 0%,#D5709B 100%)",
  left: "linear-gradient(90deg,#F7B9D2 0%,#F3AACA 100%)",
  back: "linear-gradient(180deg,#EE9DBE,#E486AC)",
  inside: "linear-gradient(180deg,#8E1A4B 0%,#B2326C 100%)",
  insideLit: "linear-gradient(180deg,#A5245D 0%,#C4467F 100%)",
  bottom: "#7A123F",
  lidFront: "linear-gradient(180deg,#FFDCEA 0%,#F7B4CF 100%)",
  lidRight: "linear-gradient(90deg,#EA97BA,#DC7BA4)",
  lidLeft: "linear-gradient(90deg,#FCC6DC,#F8B7D2)",
  lidBack: "#E88FB5",
  lidTop: "linear-gradient(135deg,#FFEFF6 0%,#FFD3E5 100%)",
} as const;

const EDGE = "inset 0 0 0 0.12cqw rgba(255,255,255,0.28)";

function Leaf({
  t,
  w,
  h,
  className,
  style,
  children,
  double,
}: {
  t: string;
  w: string;
  h: string;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  double?: boolean;
}) {
  return (
    <div
      className={cn("pointer-events-none absolute left-1/2 top-1/2", className)}
      style={{
        width: w,
        height: h,
        marginLeft: `calc(${w} / -2)`,
        marginTop: `calc(${h} / -2)`,
        transform: t,
        backfaceVisibility: double ? "visible" : "hidden",
        WebkitBackfaceVisibility: double ? "visible" : "hidden",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** One wall = an outside plane and an inside plane facing opposite ways. */
function Wall({
  t,
  w,
  h,
  out,
  inn,
  className,
}: {
  t: string;
  w: string;
  h: string;
  out: string;
  inn: string;
  className?: string;
}) {
  return (
    <>
      <Leaf t={t} w={w} h={h} className={className} style={{ background: out, boxShadow: EDGE }} />
      <Leaf
        t={`${t} rotateY(180deg)`}
        w={w}
        h={h}
        className={className}
        style={{ background: inn }}
      />
    </>
  );
}

const Z = (v: string, extra = "0cqw") => `translateZ(calc(${v} + ${extra}))`;

function BowPlane({ rot, scale = 1 }: { rot: number; scale?: number }) {
  return (
    <Leaf
      double
      className="gb-lidleaf"
      w="40cqw"
      h="25cqw"
      t={`translateY(calc(var(--LH) / -2 - 10.5cqw)) rotateY(${rot}deg) scale(${scale})`}
    >
      <svg viewBox="0 0 240 150" className="h-full w-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="gb-bow-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFC083" />
            <stop offset="0.3" stopColor="#F37A1E" />
            <stop offset="0.55" stopColor="#FFDDB3" />
            <stop offset="0.8" stopColor="#E0650C" />
            <stop offset="1" stopColor="#9B3A00" />
          </linearGradient>
          <linearGradient id="gb-bow-in" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#B24800" stopOpacity="0.55" />
            <stop offset="1" stopColor="#B24800" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M118 96C98 40 36 14 16 54C4 84 62 112 118 96Z"
          fill="url(#gb-bow-g)"
          stroke="#8A3400"
          strokeWidth="1.2"
        />
        <path
          d="M122 96C142 40 204 14 224 54C236 84 178 112 122 96Z"
          fill="url(#gb-bow-g)"
          stroke="#8A3400"
          strokeWidth="1.2"
        />
        <path d="M108 90C92 52 52 34 32 54C26 68 60 92 108 90Z" fill="url(#gb-bow-in)" />
        <path d="M132 90C148 52 188 34 208 54C214 68 180 92 132 90Z" fill="url(#gb-bow-in)" />
        <path d="M104 84C90 56 62 42 40 52" fill="none" stroke="#FFEACB" strokeWidth="2.4" opacity="0.6" strokeLinecap="round" />
        <path d="M136 84C150 56 178 42 200 52" fill="none" stroke="#FFEACB" strokeWidth="2.4" opacity="0.6" strokeLinecap="round" />
        <ellipse cx="120" cy="98" rx="19" ry="17" fill="url(#gb-bow-g)" stroke="#8A3400" strokeWidth="1.2" />
        <ellipse cx="114" cy="92" rx="8" ry="5.5" fill="#FFEACB" opacity="0.55" />
      </svg>
    </Leaf>
  );
}

function BoxScene({ open }: { open: boolean }) {
  return (
    <>
      {/* ------------ body ------------ */}
      <Wall t={Z("var(--D) / 2")} w="var(--W)" h="var(--H)" out={PAPER.front} inn={PAPER.inside} />
      <Wall
        t={`translateZ(calc(var(--D) / -2)) rotateY(180deg)`}
        w="var(--W)"
        h="var(--H)"
        out={PAPER.back}
        inn={PAPER.insideLit}
      />
      <Wall
        t="rotateY(90deg) translateZ(calc(var(--W) / 2))"
        w="var(--D)"
        h="var(--H)"
        out={PAPER.right}
        inn={PAPER.inside}
      />
      <Wall
        t="rotateY(-90deg) translateZ(calc(var(--W) / 2))"
        w="var(--D)"
        h="var(--H)"
        out={PAPER.left}
        inn={PAPER.insideLit}
      />
      <Leaf
        t="rotateX(-90deg) translateZ(calc(var(--H) / 2))"
        w="var(--W)"
        h="var(--D)"
        style={{ background: PAPER.bottom }}
      />
      {/* ribbon down the front and back of the body */}
      <Leaf t={Z("var(--D) / 2", "0.1cqw")} w="var(--R)" h="var(--H)" style={{ background: RIBBON }}>
        <span
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 whitespace-nowrap font-sans font-bold text-[#6E2700]/55 [font-size:1.25cqw] [letter-spacing:0.32em]"
          aria-hidden="true"
        >
          FOR PRECIOUS
        </span>
      </Leaf>
      <Leaf
        t={`translateZ(calc(var(--D) / -2 - 0.1cqw)) rotateY(180deg)`}
        w="var(--R)"
        h="var(--H)"
        style={{ background: RIBBON }}
      />
      {/* the lid's shadow on the body */}
      <Leaf
        t={Z("var(--D) / 2", "0.05cqw")}
        w="var(--W)"
        h="var(--H)"
        style={{
          background: "linear-gradient(180deg,rgba(90,0,40,0.34) 0,rgba(90,0,40,0) 22%)",
          opacity: open ? 0 : 1,
          transition: "opacity .4s ease",
        }}
      />

      {/* ------------ lid + bow ------------ */}
      <div
        className={cn("gb-lid absolute left-1/2 top-1/2 [transform-style:preserve-3d]", open && "gb-lid-open")}
        style={{ width: 0, height: 0 }}
      >
        <Wall
          className="gb-lidleaf"
          t={Z("var(--DL) / 2")}
          w="var(--WL)"
          h="var(--LH)"
          out={PAPER.lidFront}
          inn={PAPER.inside}
        />
        <Wall
          className="gb-lidleaf"
          t={`translateZ(calc(var(--DL) / -2)) rotateY(180deg)`}
          w="var(--WL)"
          h="var(--LH)"
          out={PAPER.lidBack}
          inn={PAPER.insideLit}
        />
        <Wall
          className="gb-lidleaf"
          t="rotateY(90deg) translateZ(calc(var(--WL) / 2))"
          w="var(--DL)"
          h="var(--LH)"
          out={PAPER.lidRight}
          inn={PAPER.inside}
        />
        <Wall
          className="gb-lidleaf"
          t="rotateY(-90deg) translateZ(calc(var(--WL) / 2))"
          w="var(--DL)"
          h="var(--LH)"
          out={PAPER.lidLeft}
          inn={PAPER.insideLit}
        />
        <Wall
          className="gb-lidleaf"
          t="rotateX(90deg) translateZ(calc(var(--LH) / 2))"
          w="var(--WL)"
          h="var(--DL)"
          out={PAPER.lidTop}
          inn={PAPER.inside}
        />
        {/* ribbon over the lid: front, top, back */}
        <Leaf className="gb-lidleaf" t={Z("var(--DL) / 2", "0.1cqw")} w="var(--R)" h="var(--LH)" style={{ background: RIBBON }} />
        <Leaf
          className="gb-lidleaf"
          t="rotateX(90deg) translateZ(calc(var(--LH) / 2 + 0.1cqw))"
          w="var(--R)"
          h="var(--DL)"
          style={{ background: RIBBON }}
        />
        <Leaf
          className="gb-lidleaf"
          t={`translateZ(calc(var(--DL) / -2 - 0.1cqw)) rotateY(180deg)`}
          w="var(--R)"
          h="var(--LH)"
          style={{ background: RIBBON }}
        />
        {/* bow: three crossed loops so it reads as volume from any angle */}
        <BowPlane rot={0} />
        <BowPlane rot={60} scale={0.92} />
        <BowPlane rot={120} scale={0.92} />
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Card poses. x / y / z are in cqw, relative to the middle of the box. */
/* ------------------------------------------------------------------ */

const CLOSED = [
  { x: -6, y: -3, z: -5 },
  { x: 0, y: -4, z: 0 },
  { x: 6, y: -3, z: 5 },
] as const;
const FAN = [
  { x: -30, y: -32, z: 3, r: -9 },
  { x: 0, y: -36, z: 0, r: 0 },
  { x: 30, y: -32, z: 3, r: 9 },
] as const;

function pose(index: number, phase: Phase, picked: number | null) {
  const tf = (x: number, y: number, z: number, r: number, s: number) =>
    `translate3d(${x}cqw, ${y}cqw, ${z}cqw) ${FACE} rotateZ(${r}deg) scale(${s})`;

  if (phase !== "open") {
    const c = CLOSED[index];
    return tf(c.x, c.y, c.z, 0, 0.96);
  }
  const f = FAN[index];
  if (picked === null) return tf(f.x, f.y, f.z, f.r, 1);
  if (picked === index) return tf(f.x, f.y - 3, 10, 0, 1.1);
  // the cards that weren't picked step away from the one that was
  const away = index < picked ? -4 : 4;
  return tf(f.x * 1.04 + away, f.y + 2, f.z - 3, f.r * 1.3, 0.9);
}

/* ------------------------------------------------------------------ */

export function GiftBox() {
  const [phase, setPhase] = useState<Phase>("closed");
  const [picked, setPicked] = useState<number | null>(null);
  const [othersRevealed, setOthersRevealed] = useState(false);
  const [shared, setShared] = useState("");
  const timers = useRef<number[]>([]);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const reducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function openBox() {
    if (phase !== "closed") return;
    if (reducedMotion()) {
      setPhase("open");
      return;
    }
    setPhase("shaking");
    later(() => setPhase("open"), 620);
  }

  function pick(index: number, element: HTMLElement) {
    if (phase !== "open" || picked !== null) return;
    setPicked(index);
    const rect = element.getBoundingClientRect();
    fireConfetti({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
    later(() => setOthersRevealed(true), 1500);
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
      setShared("Copied. Now paste it to me.");
    } catch {
      setShared(text);
    }
  }

  function reset() {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
    setPhase("closed");
    setPicked(null);
    setOthersRevealed(false);
    setShared("");
  }

  const isOpen = phase === "open";
  const bob = phase === "closed" ? "gb-float" : phase === "shaking" ? "gb-shake" : "";

  return (
    <section className="relative isolate overflow-hidden rounded-[1.25rem] bg-[#D8135F] px-5 pb-14 pt-20 text-white sm:px-10 sm:pt-24 lg:px-16 lg:py-20">
      <style>{`
        @keyframes gb-float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-1.1cqw) } }
        @keyframes gb-shake {
          0%,100% { transform: rotate(0) }
          14% { transform: rotate(-3deg) translateY(-.6cqw) }
          30% { transform: rotate(2.8deg) translateY(-.3cqw) }
          46% { transform: rotate(-2.2deg) translateY(-.5cqw) }
          62% { transform: rotate(1.6deg) }
          78% { transform: rotate(-.8deg) }
        }
        @keyframes gb-burst {
          0% { transform: translate(-50%, -50%) scale(.15); opacity: .95 }
          100% { transform: translate(-50%, -50%) scale(1.7); opacity: 0 }
        }
        .gb-float { animation: gb-float 4s ease-in-out infinite }
        .gb-shake { animation: gb-shake .62s ease-in-out }
        .gb-burst { animation: gb-burst 1.2s cubic-bezier(.2,.7,.3,1) .4s both }
        .gb-lid {
          transform: translateY(calc(var(--H) / -2 - var(--LH) / 2));
          transition: transform 1.15s cubic-bezier(.3,.85,.25,1);
        }
        .gb-lid-open {
          transform: translate3d(-7cqw, calc(var(--H) / -2 - var(--LH) / 2 - 24cqw), 9cqw) rotateZ(-13deg) rotateX(-14deg);
        }
        .gb-lidleaf { transition: opacity .5s ease .55s }
        .gb-lid-open .gb-lidleaf { opacity: 0 }
        @media (prefers-reduced-motion: reduce) {
          .gb-float, .gb-shake, .gb-burst { animation: none }
          .gb-lid { transition-duration: .01s }
          .gb-lidleaf { transition-delay: 0s; transition-duration: .01s }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_72%_58%,rgba(255,255,255,0.16),transparent_70%)]"
      />

      <div className="mx-auto grid max-w-[1180px] items-center gap-x-12 gap-y-2 lg:grid-cols-2">
        {/* headline */}
        <div className="text-center lg:col-start-1 lg:row-start-1 lg:self-end lg:text-left">
          <span className="inline-block rounded-full bg-white px-3.5 py-1 text-[0.8rem] font-bold text-[#D8135F]">
            Just for Precious
          </span>
          <h2 className="mt-5 text-balance font-sans text-[clamp(2.8rem,7.5vw,5.6rem)] font-bold leading-[0.93] tracking-[-0.045em]">
            free mystery gift
          </h2>
          <p className="mt-5 text-[1.1rem] font-medium text-white/90">
            with all my love, just for you.
          </p>
        </div>

        {/* stage */}
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div
            onClick={openBox}
            style={{ ...DIMS, perspective: "150cqw", perspectiveOrigin: "50% 34%" }}
            className={cn(
              "relative mx-auto aspect-[100/94] w-full max-w-[640px] [container-type:inline-size]",
              phase === "closed" && "cursor-pointer",
            )}
          >
            {/* floor shadow */}
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[86%] h-[14%] w-[76%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(70,0,30,0.55),transparent)]"
            />
            {isOpen && (
              <div
                aria-hidden="true"
                className="gb-burst pointer-events-none absolute left-1/2 top-[44%] h-[78%] w-[78%] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.8),rgba(255,214,168,0.3)_55%,transparent)]"
              />
            )}

            <div
              className={cn("absolute inset-0 [transform-origin:50%_80%] [transform-style:preserve-3d]", bob)}
            >
              <div
                className="absolute left-1/2 [transform-style:preserve-3d]"
                style={{ top: "63cqw", width: 0, height: 0 }}
              >
                <div
                  className="absolute left-0 top-0 [transform-style:preserve-3d]"
                  style={{ transform: `rotateX(${CAM_X}deg) rotateY(${CAM_Y}deg)` }}
                >
                  <BoxScene open={isOpen} />

                  {GIFTS.map((gift, index) => {
                    const isPicked = picked === index;
                    const revealed = isPicked || (othersRevealed && picked !== null);
                    const delay = isOpen && picked === null ? 500 + index * 130 : 0;
                    const canPick = isOpen && picked === null;

                    return (
                      <div
                        key={gift.name}
                        role="button"
                        tabIndex={canPick ? 0 : -1}
                        aria-disabled={!canPick}
                        aria-label={revealed ? gift.name : `Mystery card ${index + 1}`}
                        onClick={(event) => {
                          event.stopPropagation();
                          if (canPick) pick(index, event.currentTarget);
                        }}
                        onKeyDown={(event) => {
                          if (canPick && (event.key === "Enter" || event.key === " ")) {
                            event.preventDefault();
                            pick(index, event.currentTarget);
                          }
                        }}
                        style={{
                          width: "var(--CW)",
                          height: "var(--CH)",
                          marginLeft: "calc(var(--CW) / -2)",
                          marginTop: "calc(var(--CH) / -2)",
                          transform: pose(index, phase, picked),
                          transitionDelay: `${delay}ms`,
                        }}
                        className={cn(
                          "absolute left-0 top-0 outline-none [transform-style:preserve-3d]",
                          "transition-transform duration-[1000ms] [transition-timing-function:cubic-bezier(.34,1.4,.55,1)]",
                          canPick ? "cursor-pointer" : "pointer-events-none",
                        )}
                      >
                        <div
                          className="relative h-full w-full transition-transform duration-[850ms] [transform-style:preserve-3d] [transition-timing-function:cubic-bezier(.3,.8,.3,1)]"
                          style={{ transform: revealed ? "rotateY(180deg)" : "rotateY(0deg)" }}
                        >
                          {/* back: wrapped in ribbon */}
                          <div className="absolute inset-0 overflow-hidden rounded-[0.9cqw] bg-[linear-gradient(160deg,#FFDDEB_0%,#F591B7_100%)] shadow-[0_1.2cqw_2.4cqw_-0.8cqw_rgba(60,0,30,0.6)] [-webkit-backface-visibility:hidden] [backface-visibility:hidden]">
                            <span className="absolute inset-y-0 left-1/2 w-[17%] -translate-x-1/2" style={{ background: RIBBON }} />
                            <span className="absolute left-1/2 top-1/2 grid aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#F07A1C] font-sans font-bold text-white shadow-[0_0.4cqw_0.9cqw_-0.3cqw_rgba(90,30,0,0.6)] [font-size:8.5cqw]">
                              ?
                            </span>
                          </div>
                          {/* front: the gift */}
                          <div className="absolute inset-0 flex flex-col items-center justify-center gap-[5%] overflow-hidden rounded-[0.9cqw] border-[0.5cqw] border-[#F47B20] bg-white px-[6%] text-center text-[#A3194F] shadow-[0_1.2cqw_2.4cqw_-0.8cqw_rgba(60,0,30,0.6)] [-webkit-backface-visibility:hidden] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                            <span className="leading-none [font-size:9.5cqw]">{gift.emoji}</span>
                            <span className="text-balance font-sans font-semibold leading-tight [font-size:3.5cqw]">
                              {gift.name}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* sticker */}
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute right-[7%] top-[14%] z-[4] grid aspect-square w-[19%] rotate-[9deg] place-items-center rounded-full bg-[#F07A1C] text-center font-sans font-bold leading-[1.05] text-white shadow-[0_1.4cqw_3cqw_-1.2cqw_rgba(60,0,30,0.7)] [font-size:3.9cqw]",
                "transition-[opacity,transform] duration-500",
                phase === "closed" ? "opacity-100" : "scale-75 opacity-0",
              )}
            >
              <span>
                choose
                <br />
                from 3
              </span>
            </div>
          </div>
        </div>

        {/* controls */}
        <div
          className="mt-2 text-center lg:col-start-1 lg:row-start-2 lg:mt-0 lg:min-h-[15rem] lg:self-start lg:pt-8 lg:text-left"
          aria-live="polite"
        >
          {phase !== "open" ? (
            <button
              type="button"
              onClick={openBox}
              disabled={phase === "shaking"}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-8 font-sans text-[0.95rem] font-bold text-[#D8135F] shadow-[0_16px_34px_-16px_rgba(60,0,30,0.7)] transition-transform duration-300 hover:-translate-y-0.5 disabled:opacity-70"
            >
              <Gift className="h-4 w-4" />
              Open the gift
            </button>
          ) : picked === null ? (
            <div>
              <p className="font-sans text-xl font-semibold">Pick one, Precious.</p>
              <p className="mt-1 text-sm text-white/75">Take your time. You only get one.</p>
            </div>
          ) : (
            <div className="mx-auto max-w-sm lg:mx-0">
              <p className="font-sans text-[1.5rem] font-bold tracking-[-0.015em]">
                You got {GIFTS[picked].name}!
              </p>
              <p className="mt-1 text-sm font-medium text-white/90">{GIFTS[picked].note}</p>
              <p className="mt-3 text-pretty text-[0.95rem] leading-relaxed text-white/75">{NOTE}</p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                <button
                  type="button"
                  onClick={sharePick}
                  className="rounded-full bg-white px-6 py-3 font-sans text-[0.85rem] font-bold text-[#D8135F] transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Send my pick
                </button>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/40 px-6 py-3 font-sans text-[0.85rem] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Start again
                </button>
              </div>
              {shared ? <p className="mt-3 text-sm text-white/85">{shared}</p> : null}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default GiftBox;
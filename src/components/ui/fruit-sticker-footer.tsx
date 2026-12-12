import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Apple,
  Banana,
  Cherry,
  Citrus,
  Grape,
  Heart,
  Lock,
  type LucideIcon,
} from "lucide-react";
import { nav, site } from "@/config/site";
import { lock } from "@/lib/gate";
import { cn } from "@/lib/utils";
import { GradientOrb } from "@/components/ui/gradient-orb";
import { HEART_PATH } from "@/components/floral/HeartMark";

const FAREWELLS = [
  "for you, always",
  "my favourite person",
  "a whole little world",
  "yours, entirely",
];

function lockDevice() {
  lock();
  window.location.assign("/");
}

function Sticker({
  icon: Icon,
  className,
  rotate = 0,
  tone,
  label,
}: {
  icon: LucideIcon;
  className?: string;
  rotate?: number;
  tone: string;
  label: string;
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const origin = useRef<{ x: number; y: number; ox: number; oy: number } | null>(
    null,
  );

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    origin.current = {
      x: event.clientX,
      y: event.clientY,
      ox: offset.x,
      oy: offset.y,
    };
    setDragging(true);
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!origin.current) return;
    setOffset({
      x: origin.current.ox + event.clientX - origin.current.x,
      y: origin.current.oy + event.clientY - origin.current.y,
    });
  }

  function endDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    origin.current = null;
    setDragging(false);
  }

  return (
    <div
      aria-hidden="true"
      title={label}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${rotate}deg)`,
      }}
      className={cn(
        "pointer-events-auto absolute h-12 w-12 touch-none select-none sm:h-16 sm:w-16",
        dragging ? "z-20 cursor-grabbing" : "cursor-grab",
        className,
      )}
    >
      <svg
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full drop-shadow-[0_3px_6px_rgba(27,14,22,0.22)]"
      >
        <path
          d={HEART_PATH}
          fill="#FFFDFB"
          stroke="#241019"
          strokeOpacity="0.12"
          strokeWidth="0.9"
        />
        <path
          d={HEART_PATH}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="0.55"
          strokeDasharray="1.7 2.1"
          transform="translate(2.1 2.3) scale(0.868)"
        />
      </svg>
      <Icon
        className={cn(
          "pointer-events-none absolute left-1/2 top-[43%] h-5 w-5 -translate-x-1/2 -translate-y-1/2 sm:h-[1.65rem] sm:w-[1.65rem]",
          tone,
        )}
        strokeWidth={1.5}
      />
    </div>
  );
}

const STICKERS = [
  { icon: Cherry, tone: "text-rose-deep", className: "left-[3%] top-[2%] sm:left-[5%] sm:top-[20%]", rotate: -12, label: "Cherries" },
  { icon: Citrus, tone: "text-gold", className: "right-[5%] top-[2%] sm:right-[8%] sm:top-[18%]", rotate: 10, label: "A lemon" },
  { icon: Grape, tone: "text-rose", className: "hidden bottom-[34%] left-[7%] sm:grid", rotate: 14, label: "Grapes" },
  { icon: Apple, tone: "text-success", className: "hidden bottom-[30%] right-[8%] sm:grid", rotate: -9, label: "An apple" },
  { icon: Banana, tone: "text-gold", className: "hidden top-[52%] left-[18%] sm:grid", rotate: 7, label: "A banana" },
] as const;

export function FruitStickerFooter() {
  const [phrase, setPhrase] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(
      () => setPhrase((current) => (current + 1) % FAREWELLS.length),
      3800,
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <footer className="relative mt-24 overflow-hidden bg-[#0B0408]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#14040A_0%,#0B0408_45%,#0B0408_100%)]" />
        <GradientOrb className="-right-20 top-0 h-[240px] w-[240px] -translate-y-1/2 sm:-right-28 sm:h-[520px] sm:w-[520px]" />
        <GradientOrb className="-left-24 bottom-0 h-[240px] w-[240px] translate-y-1/2 sm:-left-32 sm:h-[520px] sm:w-[520px]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,rgba(255,46,154,0.14),transparent_58%)]" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-4 pt-10 sm:px-6 sm:pb-6 sm:pt-12">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/12 bg-white/[0.07] px-5 pb-28 pt-12 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_50px_140px_-50px_rgba(0,0,0,0.9)] backdrop-blur-2xl sm:px-10 sm:pb-10 sm:pt-14">
          <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent" />
          <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-[70%] -translate-x-1/2 rounded-full bg-white/[0.06] blur-3xl" />

          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {STICKERS.map((sticker) => (
              <Sticker key={sticker.label} {...sticker} />
            ))}
          </div>

          <div className="relative mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 font-sans text-[0.62rem] font-medium uppercase tracking-[0.28em] text-white/55">
              <Heart className="h-3 w-3 text-rose-soft" />
              The last page is never the last page
            </p>
            <p
              key={phrase}
              className="mt-5 animate-fade-up bg-[linear-gradient(100deg,#FFFFFF_0%,#FFD3E6_46%,#FF7AB8_100%)] bg-clip-text font-script text-[clamp(2.8rem,9vw,5.5rem)] leading-[0.95] text-transparent"
            >
              {FAREWELLS[phrase]}
            </p>
            <p className="mx-auto mt-5 max-w-md text-pretty text-[0.9rem] leading-relaxed text-white/60">
              A little world made for one person. Everything here is yours,{" "}
              {site.her.name}.
            </p>
          </div>

          <div className="relative mt-12 flex flex-col gap-6 border-t border-white/10 pt-6 text-[0.8rem] md:flex-row md:items-center md:justify-between">
            <nav
              aria-label="Footer"
              className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 md:justify-start"
            >
              {nav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="text-white/55 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                to="/privacy"
                className="text-white/55 transition-colors hover:text-white"
              >
                Privacy
              </Link>
            </nav>
            <div className="flex items-center justify-between gap-5">
              <button
                type="button"
                onClick={lockDevice}
                className="inline-flex items-center gap-1.5 text-white/55 transition-colors hover:text-white"
              >
                <Lock className="h-3.5 w-3.5" />
                Lock this device
              </button>
              <span className="font-sans text-[0.68rem] uppercase tracking-[0.18em] text-white/35">
                {site.domain}
              </span>
            </div>
          </div>

          <div className="relative mt-6 flex items-center justify-between gap-3 text-[0.7rem] text-white/45">
            <p>
              Made for {site.her.name}, by {site.him.name}.
            </p>
            <p className="font-display text-base italic text-rose-soft">Baber.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default FruitStickerFooter;

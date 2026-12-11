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
        "pointer-events-auto absolute grid h-11 w-11 touch-none select-none place-items-center rounded-full border bg-canvas shadow-soft sm:h-14 sm:w-14",
        tone,
        dragging ? "z-20 cursor-grabbing shadow-lift" : "cursor-grab",
        !dragging && "transition-shadow duration-300 ease-silk",
        className,
      )}
    >
      <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={1.5} />
      <span className="absolute inset-[3px] rounded-full border border-dashed border-current opacity-25" />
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
    <footer className="relative mt-24 overflow-hidden border-t border-line bg-gradient-to-b from-surface via-canvas to-blush/50">
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-28 pt-16 sm:px-8 sm:pt-20 md:pb-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {STICKERS.map((sticker) => (
            <Sticker key={sticker.label} {...sticker} />
          ))}
        </div>

        <div className="relative mx-auto max-w-2xl text-center">
          <p className="eyebrow inline-flex items-center gap-2">
            <Heart className="h-3 w-3 text-rose" />
            The last page is never the last page
          </p>
          <p
            key={phrase}
            className="mt-5 animate-fade-up font-script text-[clamp(2.8rem,9vw,5.5rem)] leading-[0.95] text-rose-deep"
          >
            {FAREWELLS[phrase]}
          </p>
          <p className="mx-auto mt-5 max-w-md text-pretty text-[0.9rem] leading-relaxed text-ink-muted">
            A little world made for one person. Everything here is yours,{" "}
            {site.her.name}.
          </p>
        </div>

        <div className="relative mt-12 flex flex-col gap-5 border-t border-line pt-6 text-[0.8rem] md:flex-row md:items-center md:justify-between">
          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-ink-muted transition-colors hover:text-rose-deep"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/privacy"
              className="text-ink-muted transition-colors hover:text-rose-deep"
            >
              Privacy
            </Link>
          </nav>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={lockDevice}
              className="inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-rose-deep"
            >
              <Lock className="h-3.5 w-3.5" />
              Lock this device
            </button>
            <span className="font-sans text-[0.68rem] uppercase tracking-[0.18em] text-ink-muted">
              {site.domain}
            </span>
          </div>
        </div>

        <div className="relative mt-6 flex flex-col items-center gap-1 text-[0.7rem] text-ink-muted sm:flex-row sm:justify-between">
          <p>
            Made for {site.her.name}, by {site.him.name}.
          </p>
          <p className="font-display text-base italic text-rose-deep">Baber.</p>
        </div>
      </div>
    </footer>
  );
}

export default FruitStickerFooter;

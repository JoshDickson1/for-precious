import { useState } from "react";
import { Gift, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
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
    <div className="mx-auto w-full max-w-[420px]">
      <div className="relative aspect-[360/340]">
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_50%_100%,rgba(194,0,95,0.18),transparent_70%)]" />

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
                opened && picked === null
                  ? "cursor-pointer"
                  : "cursor-default",
              )}
            >
              <span
                className={cn(
                  "relative block h-full w-full [transform-style:preserve-3d] transition-transform duration-700 ease-silk",
                  revealed && "[transform:rotateY(180deg)]",
                )}
              >
                <span className="absolute inset-0 flex items-center justify-center rounded-xl bg-[linear-gradient(90deg,transparent_42%,#c85a00_42%,#ffab4a_50%,#c85a00_58%,transparent_58%),#ffc0d6] text-[2.6rem] font-bold text-rose-deep shadow-lift [backface-visibility:hidden]">
                  ?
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

        <div className="absolute inset-x-[12%] bottom-0 top-[58%] overflow-hidden rounded-b-lg bg-gradient-to-r from-[#f391b5] via-[#ffbdd3] to-[#e87ba3] shadow-lift">
          <div className="absolute inset-y-0 left-1/2 w-[16%] -translate-x-1/2 bg-gradient-to-r from-[#c85a00] via-[#ffab4a] to-[#c85a00]" />
          <div className="absolute inset-x-0 top-0 h-[14%] bg-[#7a0535]/15" />
        </div>

        <div
          className={cn(
            "absolute inset-x-[8%] top-[52%] z-20 h-[15%] rounded-sm bg-gradient-to-r from-[#ffd0df] via-[#ffbdd3] to-[#f391b5] shadow-soft transition-all duration-700 ease-silk",
            opened
              ? "-translate-y-[70%] translate-x-[20%] rotate-12 opacity-0"
              : "",
          )}
        >
          <div className="absolute inset-y-0 left-1/2 w-[14%] -translate-x-1/2 bg-gradient-to-r from-[#c85a00] via-[#ffab4a] to-[#c85a00]" />
          <svg
            viewBox="0 0 120 70"
            aria-hidden="true"
            className="absolute left-1/2 top-0 h-[160%] w-[55%] -translate-x-1/2 -translate-y-[72%] drop-shadow-sm"
          >
            <defs>
              <linearGradient id="gift-bow" x1="0" x2="1">
                <stop stopColor="#c75300" />
                <stop offset=".3" stopColor="#ff9632" />
                <stop offset=".55" stopColor="#ffd2a0" />
                <stop offset=".8" stopColor="#f47b20" />
                <stop offset="1" stopColor="#b54800" />
              </linearGradient>
            </defs>
            <path
              d="M58 34C36 8 6 12 12 32C17 49 44 46 58 38Z"
              fill="url(#gift-bow)"
              stroke="#8a3400"
              strokeWidth="1.5"
            />
            <path
              d="M62 34C84 8 114 12 108 32C103 49 76 46 62 38Z"
              fill="url(#gift-bow)"
              stroke="#8a3400"
              strokeWidth="1.5"
            />
            <path
              d="M58 36C50 48 38 56 28 62L36 64L34 72C46 60 58 52 62 44Z"
              fill="url(#gift-bow)"
            />
            <path
              d="M62 36C70 48 82 56 92 62L84 64L86 72C74 60 62 52 58 44Z"
              fill="url(#gift-bow)"
            />
            <rect
              x="55"
              y="30"
              width="10"
              height="12"
              rx="5"
              fill="#ffb467"
              stroke="#8a3400"
              strokeWidth="1"
            />
          </svg>
        </div>
      </div>

      <div className="mt-6 text-center">
        {!opened ? (
          <>
            <Button size="lg" onClick={() => setOpened(true)}>
              <Gift className="h-4 w-4" />
              Open the gift
            </Button>
            <p className="mt-3 text-[0.68rem] uppercase tracking-[0.2em] text-ink-muted/70">
              One pick only. No cheating, Precious.
            </p>
          </>
        ) : picked === null ? (
          <p className="text-[0.72rem] uppercase tracking-[0.22em] text-ink-muted">
            Pick one, Precious. Choose carefully…
          </p>
        ) : (
          <div className="mx-auto max-w-sm">
            <p className="font-display text-2xl text-ink">
              You got: {GIFTS[picked].name}!
            </p>
            <p className="mt-2 text-pretty text-[0.86rem] leading-relaxed text-ink-muted">
              {NOTE}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <Button onClick={sharePick}>Send my pick</Button>
              <Button variant="secondary" onClick={reset}>
                <RotateCcw className="h-3.5 w-3.5" />
                Start again
              </Button>
            </div>
            {shared ? (
              <p className="mt-3 text-[0.78rem] leading-relaxed text-rose-deep">
                {shared}
              </p>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}

export default GiftBox;

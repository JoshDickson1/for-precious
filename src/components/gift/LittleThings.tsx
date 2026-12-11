import { useState } from "react";
import { Heart } from "lucide-react";
import { Card } from "@/components/ui/surface";
import { cn } from "@/lib/utils";

const NOTES = [
  "Your tender heart",
  "You remember the little things",
  "So stubborn 😂",
  "“I don’t have money”",
];

const LETTER = [
  "Baber, I hope you know that I notice more than you think.",
  "I notice how much you care, how thoughtful you can be, how you remember the little things, and especially how much effort you put into the people you love. Sometimes, I don’t think you give yourself enough credit for just how much of yourself you pour into others. You have such a tender heart, and I hope life is always gentle with it.",
  "Of course, you’re also stubborn, and your relationship with the words “I don’t have money” is something I may never understand. 😂 And don’t even get me started on your occasional refusal to listen to me.",
  "But honestly, these little things are part of what makes you, you. I love your softness, your intelligence, your thoughtfulness, and the way you make me feel wanted and appreciated.",
  "And for the record, even when you say you don’t really trust me, I hope you know that you can always find a safe place with me.",
  "I see you, Baber. Even the little things.",
  "Your Batman.",
];

export function LittleThings() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="grid grid-cols-2 gap-4 sm:gap-5">
        {NOTES.map((note, index) => (
          <div
            key={note}
            style={{ transform: `rotate(${index % 2 === 0 ? -3.5 : 3}deg)` }}
            className={cn(
              "relative grid aspect-square place-content-center rounded-sm p-4 text-center font-display text-[1.15rem] leading-tight shadow-soft",
              index % 2 === 0
                ? "bg-rose-deep text-on-accent"
                : "bg-surface text-ink",
            )}
          >
            <span className="absolute left-1/2 top-[-0.45rem] h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#ff9ab0,#8a001b)] shadow-[0_3px_4px_rgba(27,14,22,0.25)]" />
            {note}
          </div>
        ))}
      </div>

      {open ? (
        <Card className="paper mt-8 p-6 text-left sm:p-8">
          <div className="space-y-3">
            {LETTER.map((paragraph) => (
              <p
                key={paragraph}
                className="text-pretty text-[0.86rem] leading-relaxed text-ink/85"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <p className="mt-5 font-display text-lg italic leading-snug text-rose-deep">
            Yes, I still don’t have money. 😂
          </p>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="mt-5 text-[0.72rem] uppercase tracking-[0.18em] text-ink-muted hover:text-rose-deep"
          >
            Fold it back
          </button>
        </Card>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open the letter"
          className="group relative mx-auto mt-8 flex h-[190px] w-full max-w-[340px] items-center justify-center overflow-hidden rounded-xl border border-line bg-[linear-gradient(32deg,#e7b9ae_49.5%,transparent_50%),linear-gradient(-32deg,#e0ada2_49.5%,transparent_50%),#f0cfc6] text-rose-deep shadow-soft transition-transform duration-300 ease-silk hover:-translate-y-0.5"
        >
          <span className="absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(32deg,transparent_49.5%,#e0ada2_50%),linear-gradient(-32deg,transparent_49.5%,#e7b9ae_50%)] opacity-60" />
          <span className="relative flex flex-col items-center gap-2">
            <Heart className="h-7 w-7 fill-current text-rose-deep/90 transition-transform duration-300 group-hover:scale-110" />
            <span className="text-[0.62rem] uppercase tracking-[0.24em] text-rose-deep/80">
              Open the letter
            </span>
          </span>
        </button>
      )}
    </div>
  );
}

export default LittleThings;

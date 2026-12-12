import { cn } from "@/lib/utils";

const NOTES = [
  "Your tender heart",
  "You remember the little things",
  "So stubborn 😂",
  "“I don’t have money”",
];

export function LittleThings() {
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

      <p className="mt-7 text-center text-[0.66rem] uppercase tracking-[0.22em] text-ink-muted">
        The letter is with the others in chapter 01.
      </p>
    </div>
  );
}

export default LittleThings;

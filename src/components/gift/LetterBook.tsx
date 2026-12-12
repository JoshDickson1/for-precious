import { useId, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LilyMark } from "@/components/floral/Lily";
import { cn } from "@/lib/utils";

type Spread = {
  chapter: string;
  label: string;
  kicker: string;
  script: string;
  paragraphs: string[];
  signoff?: string;
};

const SPREADS: Spread[] = [
  {
    chapter: "01",
    label: "The mystery",
    kicker: "Our beginning",
    script: "the beginning",
    paragraphs: [
      "I remember the first impression you gave me. Calm, beautiful, reserved, and a little mysterious.",
      "You always seemed so composed, but somehow I knew there was more to you than what you let people see.",
    ],
    signoff: "Some people you just want to keep looking at.",
  },
  {
    chapter: "02",
    label: "Her heart",
    kicker: "What I noticed",
    script: "the kindness",
    paragraphs: [
      "And then came the events. The motherless babies’ home, the ADR picnic, the RURBAN Africa outreach.",
      "I got to see a different side of you. Your tenderness, the kindness in your heart, and that hunger you have to see and do more good things.",
      "Somewhere along the way, curiosity became admiration, and eventually, something much deeper.",
    ],
  },
  {
    chapter: "03",
    label: "Still you",
    kicker: "Where we are now",
    script: "still choosing you",
    paragraphs: [
      "Looking back at how we got here, with all our unexpected turns and even our ups and downs, I’m glad we found our way to each other.",
      "I think there’s something beautiful about two people choosing to keep discovering each other. I’m particularly glad I got to discover you, Baber.",
    ],
    signoff: "Funny how a stranger became my favourite person. - Your Batman.",
  },
];

export function LetterBook() {
  const [index, setIndex] = useState(0);
  const ringId = `book-ring-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const last = SPREADS.length - 1;
  const spread = SPREADS[index];
  const done = index === last;

  function next() {
    setIndex((value) => Math.min(last, value + 1));
  }

  function prev() {
    setIndex((value) => Math.max(0, value - 1));
  }

  return (
    <div className="mx-auto w-full max-w-[820px]">
      <div className="relative px-1 pb-2 sm:px-8">
        <div
          aria-hidden="true"
          className="absolute inset-x-8 -bottom-6 top-8 rounded-[50%] bg-[#3A0A18]/20 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-7 bottom-[-5px] top-3 rounded-[1.7rem] bg-[#E2D3BE]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-5 bottom-0 top-1.5 rounded-[1.7rem] bg-[#EFE3D2]"
        />

        <div className="relative [perspective:1800px]">
          <div className="relative grid grid-cols-2 overflow-hidden rounded-[1.7rem] shadow-[0_36px_80px_-34px_rgba(43,10,20,0.6)] [transform:rotateX(5deg)]">
            {/* Left page - the letter */}
            <div className="relative bg-[#FBF4E9] px-4 py-7 sm:px-10 sm:py-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_0%_0%,rgba(255,255,255,0.7),transparent_55%),radial-gradient(90%_70%_at_100%_100%,rgba(180,120,80,0.12),transparent_60%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#2E0A14]/20 via-[#2E0A14]/5 to-transparent"
              />

              <div key={index} className="relative flex h-full animate-fade-up flex-col">
                <div className="flex items-center gap-3 text-[0.52rem] uppercase tracking-[0.28em] text-[#8B6B5E] sm:text-[0.58rem]">
                  <span className="h-6 w-px bg-[#7A1B34]/60 sm:h-7" />
                  {spread.kicker}
                </div>

                <p className="mt-4 font-script text-[1.7rem] leading-[1] text-[#7A1B34] sm:mt-5 sm:text-[2.4rem]">
                  {spread.script}
                </p>

                <div className="mt-4 space-y-3 sm:mt-6 sm:space-y-3.5">
                  {spread.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-pretty text-[0.76rem] leading-[1.65] text-[#3B2A24] sm:text-[0.9rem] sm:leading-[1.7]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                {spread.signoff ? (
                  <p className="mt-5 font-display text-[1.05rem] italic leading-snug text-[#7A1B34] sm:text-lg">
                    {spread.signoff}
                  </p>
                ) : null}

                <div className="mt-auto flex items-center justify-between pt-6 text-[0.5rem] uppercase tracking-[0.22em] text-[#8B6B5E]/80 sm:text-[0.55rem]">
                  <span>For Precious</span>
                  <span>
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {String(SPREADS.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </div>

            {/* Right page - the chapter marker */}
            <div
              role={done ? undefined : "button"}
              tabIndex={done ? undefined : 0}
              aria-label={done ? undefined : "Turn the page"}
              onClick={done ? undefined : next}
              onKeyDown={
                done
                  ? undefined
                  : (event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        next();
                      }
                    }
              }
              className={cn(
                "relative overflow-hidden bg-[#4A0A1D] px-4 py-7 text-center text-[#F6E9DA] sm:px-10 sm:py-12",
                done ? "cursor-default" : "cursor-pointer",
              )}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_100%_0%,rgba(255,46,154,0.28),transparent_58%),radial-gradient(80%_60%_at_0%_100%,rgba(0,0,0,0.35),transparent_70%)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-black/30 via-black/10 to-transparent"
              />

              <div key={index} className="relative flex h-full animate-fade-up flex-col items-center">
                <p className="text-[0.5rem] uppercase tracking-[0.34em] text-[#F6E9DA]/55 sm:text-[0.55rem]">
                  Chapter
                </p>
                <p className="mt-2 font-display text-[clamp(4rem,9vw,7rem)] leading-[0.78] text-[#F6E9DA]">
                  {spread.chapter}
                </p>
                <p className="mt-3 font-sans text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-[#F6E9DA]/85 sm:text-[0.66rem]">
                  {spread.label}
                </p>
                <span className="mt-5 h-px w-10 bg-[#F6E9DA]/25 sm:mt-6" />

                <div className="relative mt-auto mb-3 mt-8 grid h-20 w-20 place-items-center sm:h-24 sm:w-24">
                  <svg
                    viewBox="0 0 100 100"
                    className="absolute inset-0 h-full w-full animate-[spin_26s_linear_infinite] text-[#F6E9DA]/45"
                  >
                    <defs>
                      <path
                        id={ringId}
                        d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
                      />
                    </defs>
                    <text style={{ fontSize: 7, letterSpacing: 1.3 }}>
                      <textPath href={`#${ringId}`} startOffset="0">
                        ONE PAGE · ONE MEMORY · FOR PRECIOUS ·
                      </textPath>
                    </text>
                  </svg>
                  <LilyMark className="h-5 w-5 text-[#F6E9DA]/80 sm:h-6 sm:w-6" />
                </div>

                <p className="text-[0.5rem] uppercase tracking-[0.24em] text-[#F6E9DA]/45 sm:text-[0.55rem]">
                  {done ? "the end, for now" : "tap to turn"}
                </p>
              </div>

              {done ? null : (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 right-0 h-12 w-12 bg-[#340713]/70 [clip-path:polygon(100%_0,100%_100%,0_100%)] sm:h-16 sm:w-16"
                />
              )}
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-[linear-gradient(90deg,rgba(0,0,0,0.02),rgba(0,0,0,0.16)_44%,rgba(255,255,255,0.08)_50%,rgba(0,0,0,0.16)_56%,rgba(0,0,0,0.02))] mix-blend-multiply"
            />
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[0.76rem]">
        <button
          type="button"
          onClick={prev}
          disabled={index === 0}
          className="inline-flex items-center gap-1.5 text-ink-muted transition-colors hover:text-rose-deep disabled:pointer-events-none disabled:opacity-35"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Turn back
        </button>

        <div className="flex items-center gap-2">
          {SPREADS.map((item, dot) => (
            <button
              key={item.chapter}
              type="button"
              onClick={() => setIndex(dot)}
              aria-label={`Go to chapter ${item.chapter}`}
              aria-current={dot === index}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300 ease-silk",
                dot === index ? "w-6 bg-rose-deep" : "w-1.5 bg-line hover:bg-rose-soft",
              )}
            />
          ))}
        </div>

        {done ? (
          <button
            type="button"
            onClick={() => setIndex(0)}
            className="text-rose-deep hover:underline hover:underline-offset-4"
          >
            Read it again
          </button>
        ) : (
          <button
            type="button"
            onClick={next}
            className="inline-flex items-center gap-1.5 font-medium text-rose-deep hover:underline hover:underline-offset-4"
          >
            Turn the page
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}

export default LetterBook;

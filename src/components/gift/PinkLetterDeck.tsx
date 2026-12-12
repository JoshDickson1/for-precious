import { useId, useState } from "react";
import { BookOpen, ChevronDown, Heart, Mail, Sparkles } from "lucide-react";
import { LilyMark } from "@/components/floral/Lily";
import { cn } from "@/lib/utils";

type Letter = {
  source: "envelope" | "book" | "future";
  chapter: string;
  script: string;
  title: string;
  paragraphs: string[];
  signoff?: string;
  postscript?: string;
};

const LETTERS: Letter[] = [
  {
    source: "envelope",
    chapter: "00",
    script: "under the flap",
    title: "I see you, Baber.",
    paragraphs: [
      "Baber, I hope you know that I notice more than you think.",
      "I notice how much you care, how thoughtful you can be, how you remember the little things, and especially how much effort you put into the people you love. Sometimes, I don’t think you give yourself enough credit for just how much of yourself you pour into others. You have such a tender heart, and I hope life is always gentle with it.",
      "Of course, you’re also stubborn, and your relationship with the words “I don’t have money” is something I may never understand. 😂 And don’t even get me started on your occasional refusal to listen to me.",
      "But honestly, these little things are part of what makes you, you. I love your softness, your intelligence, your thoughtfulness, and the way you make me feel wanted and appreciated.",
      "And for the record, even when you say you don’t really trust me, I hope you know that you can always find a safe place with me.",
    ],
    signoff: "I see you, Baber. Even the little things. — Your Batman.",
    postscript: "Yes, I still don’t have money. 😂",
  },
  {
    source: "book",
    chapter: "01",
    script: "the beginning",
    title: "The mystery",
    paragraphs: [
      "I remember the first impression you gave me. Calm, beautiful, reserved, and a little mysterious.",
      "You always seemed so composed, but somehow I knew there was more to you than what you let people see.",
    ],
    signoff: "Some people you just want to keep looking at.",
  },
  {
    source: "book",
    chapter: "02",
    script: "the kindness",
    title: "Her heart",
    paragraphs: [
      "And then came the events. The motherless babies’ home, the ADR picnic, the RURBAN Africa outreach.",
      "I got to see a different side of you. Your tenderness, the kindness in your heart, and that hunger you have to see and do more good things.",
      "Somewhere along the way, curiosity became admiration, and eventually, something much deeper.",
    ],
  },
  {
    source: "book",
    chapter: "03",
    script: "still choosing you",
    title: "Still you",
    paragraphs: [
      "Looking back at how we got here, with all our unexpected turns and even our ups and downs, I’m glad we found our way to each other.",
      "I think there’s something beautiful about two people choosing to keep discovering each other. I’m particularly glad I got to discover you, Baber.",
    ],
    signoff: "Funny how a stranger became my favourite person. — Your Batman.",
  },
  {
    source: "future",
    chapter: "04",
    script: "all the things ahead",
    title: "The rest of the story",
    paragraphs: [
      "I don’t know everything the future has planned for us, but I know there are so many things I’d love to experience with you.",
      "More dates, more random adventures, more laughter, more memories, more places to see, and more ordinary days that somehow become special simply because we’re sharing them. I look forward to watching you grow, pursuing our individual dreams, and finding ways to make room for each other along the way.",
      "I can’t promise that every day will be perfect, or that we’ll never disagree. But I can promise that even when things aren’t going smoothly, I’ll keep trying to put a smile on your face. I want us to keep choosing each other, even on the days when choosing each other takes a little more effort.",
      "And if you ever find yourself wondering how much you mean to me, remember this: I chose you, Baber. And I hope you never have to compete for a place you’ve already been given.",
      "Here’s to all the things we haven’t done yet, all the places we haven’t been, and all the beautiful memories still waiting for us.",
      "I can’t wait.",
    ],
    signoff: "See you at our next adventure, Baber. — Your Batman.",
  },
];

function LetterCard({ letter }: { letter: Letter }) {
  const [open, setOpen] = useState(false);
  const bodyId = useId();
  const needsToggle =
    letter.paragraphs.length > 2 || Boolean(letter.postscript);
  const shown =
    needsToggle && !open ? letter.paragraphs.slice(0, 2) : letter.paragraphs;
  const showEnding = !needsToggle || open;

  const SourceIcon =
    letter.source === "envelope"
      ? Mail
      : letter.source === "book"
        ? BookOpen
        : Sparkles;
  const sourceLabel =
    letter.source === "envelope"
      ? "From the envelope"
      : letter.source === "book"
        ? "From the book"
        : "For what’s ahead";
  const envelope = letter.source === "envelope";

  return (
    <article
      className={cn(
        "group relative mb-4 break-inside-avoid overflow-hidden rounded-[1.4rem] border p-5 shadow-[0_18px_44px_-30px_rgba(194,0,95,0.55)] transition-all duration-500 ease-silk hover:-translate-y-1 hover:shadow-[0_28px_60px_-30px_rgba(194,0,95,0.5)] sm:p-6",
        envelope
          ? "border-rose-soft/45 bg-[linear-gradient(150deg,#FFEAF4_0%,#FFC9E0_55%,#FF9CC7_100%)]"
          : letter.source === "future"
            ? "border-white/80 bg-[linear-gradient(150deg,#FFF8FC_0%,#FFD9EA_58%,#FFB3D5_100%)]"
            : "border-white/80 bg-[linear-gradient(150deg,#FFF9FC_0%,#FFE4F0_58%,#FFC7DF_100%)]",
      )}
    >
      <div className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-white/45 blur-2xl" />
      <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent" />

      <div className="relative flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/70 bg-white/50 px-2.5 py-1 text-[0.54rem] font-medium uppercase tracking-[0.22em] text-rose-deep/80">
          <SourceIcon className="h-3 w-3" />
          {sourceLabel}
        </span>
        <span className="font-display text-sm italic text-rose-deep/45">
          {letter.chapter}
        </span>
      </div>

      <p className="relative mt-5 font-script text-[1.7rem] leading-none text-rose-deep">
        {letter.script}
      </p>
      <h3 className="relative mt-1.5 font-display text-[1.45rem] leading-tight text-ink">
        {letter.title}
      </h3>

      <div
        id={bodyId}
        className="relative mt-4 space-y-2.5 text-pretty text-[0.82rem] leading-[1.7] text-rose-deep/80"
      >
        {shown.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      {needsToggle ? (
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={bodyId}
          className="relative mt-3 inline-flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-rose-deep/65 transition-colors hover:text-rose-deep"
        >
          {open ? "see less" : "read more"}
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 transition-transform duration-300",
              open && "rotate-180",
            )}
          />
        </button>
      ) : null}

      {showEnding && letter.signoff ? (
        <p className="relative mt-5 font-display text-[0.98rem] italic leading-snug text-rose-deep/90">
          {letter.signoff}
        </p>
      ) : null}

      {showEnding && letter.postscript ? (
        <p className="relative mt-3 text-[0.8rem] leading-relaxed text-rose-deep/70">
          {letter.postscript}
        </p>
      ) : null}

      <div className="relative mt-5 flex items-center justify-between border-t border-rose-deep/10 pt-3">
        <span className="text-[0.52rem] uppercase tracking-[0.24em] text-rose-deep/45">
          For Precious
        </span>
        <Heart className="h-3.5 w-3.5 fill-rose/30 text-rose/40" />
      </div>
    </article>
  );
}

export function PinkLetterDeck() {
  return (
    <section
      id="letter-deck"
      className="relative isolate overflow-hidden rounded-[2rem] border border-rose-soft/30 bg-[radial-gradient(125%_130%_at_8%_0%,#FFF8FC_0%,#FFE3F0_36%,#FFF9FC_68%,#FFFFFF_100%)] px-4 py-10 shadow-[0_36px_110px_-48px_rgba(194,0,95,0.5)] sm:px-8 sm:py-12"
    >
      <div className="pointer-events-none absolute -left-16 top-16 h-56 w-56 rounded-full bg-rose/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 bottom-10 h-64 w-64 rounded-full bg-blush-strong/40 blur-3xl" />
      <Heart className="pointer-events-none absolute left-[7%] top-[13%] h-5 w-5 rotate-[-16deg] fill-rose/20 text-rose/20 sm:h-7 sm:w-7" />
      <Heart className="pointer-events-none absolute right-[8%] top-[24%] h-3.5 w-3.5 rotate-12 fill-rose-deep/15 text-rose-deep/15 sm:h-5 sm:w-5" />
      <LilyMark className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 text-rose-deep/[0.06] sm:h-64 sm:w-64" />
      <LilyMark className="pointer-events-none absolute -bottom-12 -left-10 h-40 w-40 rotate-12 text-rose/[0.05] sm:h-52 sm:w-52" />

      <div className="relative">
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-rose-soft/45 bg-white/60 px-3.5 py-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.3em] text-rose-deep shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md">
            <Mail className="h-3 w-3" />
            Every letter
          </span>
          <p className="mt-4 font-script text-[clamp(1.9rem,4.8vw,2.9rem)] leading-none text-rose-deep">
            from the book, the envelope &amp; what’s ahead.
          </p>
          <p className="mt-3 max-w-md text-pretty text-[0.86rem] leading-relaxed text-rose-deep/70">
            Five letters, kept together. Read them slowly, in any order.
          </p>
        </div>

        <div className="mt-8 columns-1 gap-4 md:columns-2">
          {LETTERS.map((letter) => (
            <LetterCard key={letter.chapter} letter={letter} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default PinkLetterDeck;

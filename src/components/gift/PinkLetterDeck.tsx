
import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type Letter = {
  chapter: string;
  eyebrow: string;
  title: string;
  paragraphs: string[];
  signoff?: string;
  postscript?: string;
};

const LETTERS: Letter[] = [
  {
    chapter: "00",
    eyebrow: "Before you begin",
    title: "A little something, for you.",
    paragraphs: [
      "Hi, Baber.",
      "I wanted to make something that was a little more personal than the usual gifts. Something you could come back to, explore at your own pace, and hopefully smile at whenever you do.",
      "There are things I have said, things I probably haven't said enough, and little moments that have stayed with me. I gathered some of them here.",
      "Nothing complicated. Just a few pieces of my heart, put together for someone who has become rather important to it.",
    ],
    signoff: "Enjoy this, Precious.",
  },
  {
    chapter: "01",
    eyebrow: "The first impression",
    title: "I wanted to know you.",
    paragraphs: [
      "I remember the impression you gave me. The way you spoke, how you carried yourself, your calmness and that reserved nature of yours. You were beautiful, of course, but there was something beyond that which made me curious.",
      "I had a feeling there was so much more to discover underneath all that composure.",
      "And then there were the little gestures. Valentine's Day, my birthday, the gifts you got me. I don't think you fully understand how much those moments meant to me. It wasn't just about receiving something; it was knowing that you had thought about me.",
      "Somewhere between getting to know you and experiencing these little things, you became someone I was genuinely excited to hear from.",
    ],
    signoff: "I'm glad I paid attention.",
  },
  {
    chapter: "02",
    eyebrow: "What I discovered",
    title: "There's so much to admire.",
    paragraphs: [
      "I think the events we attended together showed me a side of you that I might not have discovered otherwise.",
      "The Motherless Babies Home visit, the ADR picnic, and the RURBAN Africa outreach. I remember seeing the tenderness in your eyes, the way you connected with people, and the genuine goodness you carry.",
      "I saw someone who wants more out of life, someone with a heart for doing good things and a desire to make a difference. And honestly, that made me admire you even more.",
      "There's something beautiful about discovering that the person you find attractive is also someone whose character you deeply respect.",
    ],
    signoff: "Never lose that part of yourself, Precious.",
  },
  {
    chapter: "03",
    eyebrow: "One of my favourite memories",
    title: "A little chaos, a lot of fun.",
    paragraphs: [
      "Remember that day we were running around on the main road, playing with each other and going through our phones?",
      "I still find that memory funny. It was slightly frightening, definitely unserious, and probably not the most responsible thing we've ever done. 😂",
      "But I loved it. There was something so effortless about that moment. No elaborate plans, no special occasion, no pressure to make anything happen. Just the two of us being silly and enjoying ourselves.",
      "I think those are the moments I treasure most. The ones that aren't planned, the ones that happen in between everything else, and the ones that become memories without either of us realising it.",
    ],
    signoff: "We really need to do more unserious things together. 😂",
  },
  {
    chapter: "04",
    eyebrow: "A little further ahead",
    title: "I hope there's a lot more.",
    paragraphs: [
      "I don't know exactly what every part of the future looks like, but I know I want to experience more of it with you.",
      "More dates, random adventures, silly conversations, our little disagreements, and those moments when neither of us wants to admit we're wrong. Honestly, some of our disagreements are funny. I hope we never lose that ability to laugh with each other.",
      "There's something I also want you to understand. I love you, Precious. With everything in me. This season hasn't been the most favourable financially, and sometimes I wish I could do more, give more, and create more beautiful experiences for you. But I never want you to mistake what I can afford right now for how deeply I care about you.",
      "I want to show up for you, celebrate you, support the things you're becoming, and keep discovering the many versions of you that life has yet to reveal.",
      "I don't need us to have everything figured out today. I just want us to keep being intentional, honest, kind to each other, and willing to grow.",
      "And whenever you need your Batman, you know where to find him.",
    ],
    signoff: "Here's to us, Baber. Whatever beautiful things come next.",
    postscript: "P.S. Your Batman still deserves some appreciation, by the way.",
  },
];

function LetterCard({ letter }: { letter: Letter }) {
  const [open, setOpen] = useState(false);
  const bodyId = useId();

  const needsToggle = letter.paragraphs.length > 3;
  const shown =
    needsToggle && !open
      ? letter.paragraphs.slice(0, 2)
      : letter.paragraphs;

  const showEnding = !needsToggle || open;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#E8E1D6] bg-[#FFFEFA] transition-colors duration-300 hover:border-[#CDB5A9]">
      <div className="flex items-center justify-between border-b border-[#EEE9E0] px-6 py-4 sm:px-8">
        <span className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[#98766D]">
          {letter.eyebrow}
        </span>
        <span className="font-serif text-sm italic text-[#B4A69A]">
          {letter.chapter}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-6 py-7 sm:px-8 sm:py-9">
        <h3 className="max-w-md font-serif text-[clamp(1.8rem,3vw,2.35rem)] leading-[1.12] tracking-[-0.035em] text-[#292721]">
          {letter.title}
        </h3>

        <div
          id={bodyId}
          className="mt-6 space-y-4 text-[0.94rem] leading-[1.9] text-[#625E55]"
        >
          {shown.map((paragraph, index) => (
            <p key={`${letter.chapter}-${index}`}>{paragraph}</p>
          ))}

          {showEnding && letter.signoff && (
            <p className="border-l-2 border-[#B58C80] pl-4 font-serif text-base italic leading-relaxed text-[#80665C]">
              {letter.signoff}
            </p>
          )}

          {showEnding && letter.postscript && (
            <p className="text-sm text-[#93877B]">
              {letter.postscript}
            </p>
          )}
        </div>

        {needsToggle && (
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={bodyId}
            className="mt-6 inline-flex w-fit items-center gap-2 border-b border-[#C9B4A7] pb-1 text-xs font-medium text-[#80665C] transition-colors hover:border-[#292721] hover:text-[#292721]"
          >
            {open ? "Close letter" : "Continue reading"}
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 transition-transform duration-300",
                open && "rotate-180"
              )}
            />
          </button>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[#EEE9E0] px-6 py-3 sm:px-8">
        <span className="text-[0.62rem] uppercase tracking-[0.16em] text-[#B0A69A]">
          Joshua, to Precious
        </span>
        <span className="font-serif text-sm italic text-[#B58C80]">
          With love.
        </span>
      </div>
    </article>
  );
}

export function PinkLetterDeck() {
  return (
    <section
      id="letter-deck"
      className="relative overflow-hidden rounded-2xl border border-[#E8E1D6] bg-[#F5F1E9] px-4 py-10 sm:px-8 sm:py-14"
    >
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center sm:mb-14">
          <span className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-[#98766D]">
            A collection of personal letters
          </span>

          <h2 className="mt-4 font-serif text-[clamp(2.1rem,5vw,3.4rem)] leading-[1.05] tracking-[-0.04em] text-[#292721]">
            Things I wanted you to know.
          </h2>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#777166]">
            Five little pieces of our story. Some things are easier to put
            into words when you have the time to find the right ones.
          </p>

          <div className="mx-auto mt-6 h-px w-12 bg-[#B58C80]" />
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {LETTERS.map((letter) => (
            <LetterCard key={letter.chapter} letter={letter} />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-2 text-center">
          <span className="font-serif text-lg italic text-[#80665C]">
            That's not all, Baber.
          </span>
          <p className="text-xs text-[#93877B]">
            There's more waiting for you elsewhere.
          </p>
        </div>
      </div>
    </section>
  );
}

export default PinkLetterDeck;

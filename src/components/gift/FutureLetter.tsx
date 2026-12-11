import { Reveal } from "@/components/motion/Reveal";
import { LilyMark } from "@/components/floral/Lily";

const PARAGRAPHS = [
  "I don’t know everything the future has planned for us, but I know there are so many things I’d love to experience with you.",
  "More dates, more random adventures, more laughter, more memories, more places to see, and more ordinary days that somehow become special simply because we’re sharing them. I look forward to watching you grow, pursuing our individual dreams, and finding ways to make room for each other along the way.",
  "I can’t promise that every day will be perfect, or that we’ll never disagree. But I can promise that even when things aren’t going smoothly, I’ll keep trying to put a smile on your face. I want us to keep choosing each other, even on the days when choosing each other takes a little more effort.",
  "And if you ever find yourself wondering how much you mean to me, remember this: I chose you, Baber. And I hope you never have to compete for a place you’ve already been given.",
  "Here’s to all the things we haven’t done yet, all the places we haven’t been, and all the beautiful memories still waiting for us.",
  "I can’t wait.",
  "Your Batman.",
];

export function FutureLetter() {
  return (
    <div className="relative overflow-hidden rounded-xl2 border border-line bg-white/70 p-6 shadow-soft backdrop-blur-xl sm:p-9">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(255,46,154,0.16),transparent_70%)]" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(194,0,95,0.12),transparent_70%)]" />

      <div className="relative">
        <div className="flex items-center gap-2 text-rose">
          <LilyMark className="h-4 w-4" />
          <p className="eyebrow">All the things ahead</p>
        </div>

        <div className="mt-5 space-y-4">
          {PARAGRAPHS.map((paragraph, index) => (
            <Reveal key={paragraph} delay={Math.min(index * 0.05, 0.3)} y={10}>
              <p className="text-pretty text-[0.9rem] leading-relaxed text-ink/85">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 font-display text-lg italic leading-snug text-rose-deep">
          See you at our next adventure, Baber.
        </p>
      </div>
    </div>
  );
}

export default FutureLetter;

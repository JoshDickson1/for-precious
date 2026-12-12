
import type { ReactNode } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { PinkLetterDeck } from "@/components/gift/PinkLetterDeck";
import { LittleThings } from "@/components/gift/LittleThings";
import { GiftBox } from "@/components/gift/GiftBox";
import { PhoneCall } from "@/components/gift/PhoneCall";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/config/site";

function Chapter({
  index,
  eyebrow,
  title,
  note,
  children,
}: {
  index: string;
  eyebrow: string;
  title: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-20">
      <Reveal>
        <div className="mb-8 max-w-xl">
          <p className="eyebrow mb-2">
            {index} - {eyebrow}
          </p>
          <h2 className="font-display text-display-md text-balance text-ink">
            {title}
          </h2>
          {note ? (
            <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-muted">
              {note}
            </p>
          ) : null}
        </div>
      </Reveal>
      <Reveal delay={0.05}>{children}</Reveal>
    </section>
  );
}

export default function Gift() {
  return (
    <div className="pb-10">
      <PageHeader
        eyebrow="Made with you in mind"
        title={`For ${site.her.name}, always.`}
        intro={`I could have gotten you something, written you a letter, or simply told you how I feel. I decided to do all of that, and a little more. This is yours, Baber.`}
      />

      <Chapter
        index="01"
        eyebrow="Where it began"
        title="A girl I wanted to know"
        note="Five letters. A few things I've been meaning to tell you. No need to rush through them."
      >
        <PinkLetterDeck />
      </Chapter>

      <Chapter
        index="02"
        eyebrow="Things you might not notice"
        title="Yes, I pay attention."
        note="The little details, the random moments, and the things you do without thinking twice. I notice more than I let on."
      >
        <LittleThings />
      </Chapter>

      <Chapter
        index="03"
        eyebrow="Something for you"
        title="A little surprise."
        note="I have something else for you. Go on, open it."
      >
        <GiftBox />
      </Chapter>

      <Chapter
        index="04"
        eyebrow="A moment with me"
        title="Pick up, Babbbeeee."
        note="I have a few things I'd rather tell you than type. Answer when you're ready."
      >
        <PhoneCall />
      </Chapter>
    </div>
  );
}

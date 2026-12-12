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
            {index} — {eyebrow}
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
        eyebrow="A gift, just because"
        title="Something I made for you."
        intro={`No occasion, ${site.her.name}. I just wanted a place that felt like us — the beginning, the little things, and one thing you get to choose.`}
      />

      <Chapter
        index="01"
        eyebrow="Our beginning"
        title="The girl underneath the mystery"
        note="Five letters from the book, the envelope, and what’s ahead. Take your time."
      >
        <PinkLetterDeck />
      </Chapter>

      <Chapter
        index="02"
        eyebrow="The little things"
        title="Everything I notice"
        note="A few of the small things that make you, you. The letter now lives with the others above."
      >
        <LittleThings />
      </Chapter>

      <section className="mt-20">
        <GiftBox />
      </section>

      <Chapter
        index="04"
        eyebrow="One phone call"
        title="Pick up, Baber"
        note="Press answer. It rings for you."
      >
        <PhoneCall />
      </Chapter>

      {/* <Reveal className="mt-20">
        <div className="relative overflow-hidden rounded-xl2 border border-line bg-gradient-to-br from-blush via-surface to-canvas px-6 py-12 text-center sm:px-10 sm:py-14">
          <LilyMark className="mx-auto h-7 w-7 text-rose" />
          <p className="eyebrow mt-4">One last thing</p>
          <h2 className="mt-3 font-display text-[clamp(2rem,5vw,3rem)] leading-[1.05] text-balance text-ink">
            Will you keep choosing me?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-pretty text-[0.9rem] leading-relaxed text-ink-muted">
            There’s a page for that answer. Take your time — every answer is
            allowed here.
          </p>
          <div className="mt-7">
            <Link to="/our-question" className={buttonVariants({ size: "lg" })}>
              Yes, always ♥
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Reveal> */}
    </div>
  );
}

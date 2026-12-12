import { Link } from "react-router-dom";
import { ChapterFolder } from "@/components/cards/ChapterFolder";
import { publishedMemories } from "@/content/memories";
import { memoryDate } from "@/lib/date";
import type { Memory } from "@/types";

const categoryLabel: Record<Memory["category"], string> = {
  beginning: "The beginning",
  us: "Us",
  firsts: "Firsts",
  later: "Still ahead",
};

export default function Story() {
  return (
    <div className="grid gap-14 pt-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
      {/* Left: one big statement, pinned while the list scrolls */}
      <header className="lg:sticky lg:top-24 lg:self-start">
        <h1 className="font-display text-[clamp(3.6rem,9.5vw,8.5rem)] leading-[0.88] tracking-[-0.035em] text-ink">
          Our story,
          <br />
          <span className="italic text-rose-deep">so far.</span>
        </h1>

        <p className="mt-9 max-w-[24ch] text-balance text-xl leading-snug text-ink-muted">
          Only what really happened. The rest gets added as it does.
        </p>

        <p className="mt-12 font-display text-lg text-ink-muted">
          <span className="text-3xl italic tabular-nums text-rose-deep">
            {publishedMemories.length}
          </span>{" "}
          {publishedMemories.length === 1 ? "chapter" : "chapters"} written
        </p>
      </header>

      {/* Right: a contents page. Each row is one link, nothing repeated. */}
      <ol className="border-t border-ink">
        {publishedMemories.map((memory, index) => {
          const date = memoryDate(memory.date, memory.datePrecision);
          return (
            <li
              key={memory.slug}
              className="group relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 border-b border-line py-8 sm:grid-cols-[4rem_minmax(0,1fr)] xl:grid-cols-[4rem_minmax(0,1fr)_150px] xl:items-center"
            >
              <span className="pt-1.5 font-display text-2xl italic tabular-nums text-rose-deep sm:text-3xl">
                {String(memory.order).padStart(2, "0")}
              </span>

              <div>
                <p className="text-sm text-ink-muted">
                  {date ?? categoryLabel[memory.category]}
                </p>
                <h2 className="mt-1.5 text-balance font-display text-[1.8rem] leading-[1.08] tracking-[-0.01em] text-ink transition-colors duration-300 group-hover:text-rose-deep sm:text-[2.2rem]">
                  <Link
                    to={`/our-story/${memory.slug}`}
                    className="after:absolute after:inset-0 after:content-['']"
                  >
                    {memory.title}
                  </Link>
                </h2>
                <p className="mt-3 max-w-[46ch] text-pretty text-base leading-relaxed text-ink-muted">
                  {memory.summary}
                </p>
              </div>

              <div className="hidden xl:block">
                <ChapterFolder
                  memory={memory}
                  index={index}
                  className="lg:mx-0 lg:w-[220px]"
                />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
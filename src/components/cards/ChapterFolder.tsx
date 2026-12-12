import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import GlassFolder, { type FolderFile } from "@/components/ui/glass-folder-cards";
import { memoryDate } from "@/lib/date";
import { cn } from "@/lib/utils";
import type { Memory } from "@/types";

const categoryLabel: Record<Memory["category"], string> = {
  beginning: "The beginning",
  us: "Us",
  firsts: "Firsts",
  later: "Still ahead",
};

const shortLabel: Record<string, string> = {
  "the-organisation": "ADR",
  "rurban-africa": "Rurban",
  "the-linkedin-plot-twist": "LinkedIn",
  "when-we-met-for-real": "For real",
  "babe-baber": "Babe. Baber.",
  "the-way-we-are": "Us",
};

export function ChapterFolder({
  memory,
  index,
  variant = "story",
  className,
}: {
  memory: Memory;
  index: number;
  variant?: "home" | "story";
  className?: string;
}) {
  const navigate = useNavigate();
  const shellRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(220);
  const date = memoryDate(memory.date, memory.datePrecision);
  const chapter = `Chapter ${String(memory.order).padStart(2, "0")}`;
  const category = categoryLabel[memory.category];
  const isHome = variant === "home";

  useEffect(() => {
    const el = shellRef.current;
    if (!el) return;
    const resize = () => {
      const next = Math.floor(el.getBoundingClientRect().width);
      setWidth(Math.max(180, Math.min(340, next)));
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const files: FolderFile[] = [
    {
      name: isHome ? "The short version" : memory.title,
      meta: isHome ? "Start here" : chapter,
    },
    { name: "What I remember", meta: `${memory.body.length} notes` },
    { name: "Read the chapter", meta: "Open" },
  ];

  return (
    <div
      ref={shellRef}
      className={cn("chapter-folder mx-auto w-full", className)}
    >
      <GlassFolder
        label={isHome ? shortLabel[memory.slug] ?? memory.title : memory.title}
        meta={isHome ? `${chapter} · ${date ?? category}` : date ?? category}
        tone="light"
        art="none"
        seed={memory.order}
        files={files}
        action="none"
        labelPlacement="bottom-left"
        width={width}
        appear
        appearDelay={Math.min(index * 60, 240)}
        onFileSelect={() => navigate(`/our-story/${memory.slug}`)}
      />
    </div>
  );
}

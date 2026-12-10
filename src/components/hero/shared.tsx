import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Tone = "on-light" | "on-dark";

export function HeroLink({
  to,
  children,
  tone = "on-light",
  className,
}: {
  to: string;
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={cn(
        "group inline-flex items-center gap-2 border-b pb-1 font-sans text-[0.82rem] font-medium tracking-[-0.01em] transition-colors duration-300",
        tone === "on-light"
          ? "border-[#241019]/25 text-[#241019] hover:border-[#9C3560] hover:text-[#9C3560]"
          : "border-white/30 text-white/90 hover:border-white hover:text-white",
        className,
      )}
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

export function HeroButton({
  to,
  children,
  tone = "on-light",
}: {
  to: string;
  children: ReactNode;
  tone?: Tone;
}) {
  return (
    <Link
      to={to}
      className={cn(
        "group inline-flex h-11 items-center gap-2 rounded-full px-6 font-sans text-[0.84rem] font-medium tracking-[-0.01em] transition-all duration-300 ease-silk active:translate-y-px",
        tone === "on-light"
          ? "bg-[#241019] text-[#FBF5F1] hover:bg-[#9C3560] hover:text-white"
          : "bg-white text-[#1A0A11] hover:bg-[#FFD9E8]",
      )}
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 ease-silk group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}

export function HeroEyebrow({
  children,
  tone = "on-light",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-sans text-[0.62rem] font-medium uppercase tracking-[0.3em]",
        tone === "on-light" ? "text-[#241019]/50" : "text-white/55",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Splits the dynamic greeting so posters can set it on two lines. */
export function greetingLines(greeting: string) {
  const words = greeting.trim().split(/\s+/);
  const first = words[0] ?? "";
  const rest = words.slice(1).join(" ");
  return { first, rest };
}

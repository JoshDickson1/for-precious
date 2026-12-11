import { cn } from "@/lib/utils";

export function GradientOrb({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute rounded-full", className)}
      style={{
        background:
          "radial-gradient(circle at 30% 22%, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.06) 14%, rgba(255,255,255,0) 26%), radial-gradient(circle at 38% 32%, #ff5b7f 0%, #e3133f 30%, #9e002e 54%, #4f0018 76%, #1b0209 92%, #0b0206 100%)",
        boxShadow:
          "inset -24px -30px 70px rgba(0,0,0,0.55), inset 16px 20px 46px rgba(255,255,255,0.1), 0 40px 100px -30px rgba(0,0,0,0.85)",
      }}
    />
  );
}

export default GradientOrb;

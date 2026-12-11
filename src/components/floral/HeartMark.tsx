import { useId } from "react";
import { cn } from "@/lib/utils";

export const HEART_PATH =
  "M16 28.6C16 28.6 2.4 20.1 2.4 11.2C2.4 6.6 6 3.2 10.2 3.2C12.8 3.2 14.9 4.6 16 6.6C17.1 4.6 19.2 3.2 21.8 3.2C26 3.2 29.6 6.6 29.6 11.2C29.6 20.1 16 28.6 16 28.6Z";

export function HeartMark({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const grad = `heart-grad-${uid}`;
  const gloss = `heart-gloss-${uid}`;
  const shade = `heart-shade-${uid}`;
  const soft = `heart-soft-${uid}`;

  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      focusable="false"
      className={cn("h-8 w-8", className)}
    >
      <defs>
        <linearGradient id={grad} x1="14%" y1="2%" x2="86%" y2="98%">
          <stop offset="0%" stopColor="#ff8dc4" />
          <stop offset="26%" stopColor="#ff2e9a" />
          <stop offset="55%" stopColor="#b00055" />
          <stop offset="80%" stopColor="#4e0a26" />
          <stop offset="100%" stopColor="#120208" />
          <animateTransform
            attributeName="gradientTransform"
            type="rotate"
            from="0 0.5 0.5"
            to="360 0.5 0.5"
            dur="26s"
            repeatCount="indefinite"
          />
        </linearGradient>
        <radialGradient id={gloss} cx="32%" cy="18%" r="74%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="32%" stopColor="#ffe3f1" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#ffe3f1" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={shade} cx="70%" cy="96%" r="74%">
          <stop offset="0%" stopColor="#120208" stopOpacity="0.38" />
          <stop offset="72%" stopColor="#120208" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#120208" stopOpacity="0" />
        </radialGradient>
        <filter id={soft} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="0.35" />
        </filter>
      </defs>

      <path
        d={HEART_PATH}
        transform="translate(0 1.1)"
        fill="#1c0210"
        opacity="0.6"
        filter={`url(#${soft})`}
      />
      <path d={HEART_PATH} transform="translate(0 0.55)" fill="#4a0a1d" />
      <path d={HEART_PATH} fill={`url(#${grad})`} />
      <path d={HEART_PATH} fill={`url(#${shade})`} />
      <path
        d={HEART_PATH}
        fill={`url(#${gloss})`}
        style={{ mixBlendMode: "screen" }}
      />
    </svg>
  );
}

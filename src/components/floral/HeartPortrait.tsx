import { useId, useState } from "react";
import { Lily } from "@/components/floral/Lily";
import { cn } from "@/lib/utils";

/**
 * A clean, smooth heart in clip-path's 0–1 space. Cubic curves keep the
 * silhouette crisp at any size, unlike a sampled polygon.
 */
const HEART_PATH =
  "M0.5 0.94 C0.22 0.72 0.03 0.55 0.03 0.33 C0.03 0.14 0.17 0.03 0.32 0.03 C0.41 0.03 0.47 0.08 0.5 0.14 C0.53 0.08 0.59 0.03 0.68 0.03 C0.83 0.03 0.97 0.14 0.97 0.33 C0.97 0.55 0.78 0.72 0.5 0.94 Z";

export function HeartPortrait({
  src = "/her.jpg",
  alt = "Precious",
  className,
}: {
  src?: string;
  alt?: string;
  className?: string;
}) {
  const rawId = useId();
  const clipId = `heart-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn("relative mx-auto w-full", className)}>
      <div
        aria-hidden="true"
        className="absolute inset-[7%] rounded-full bg-[radial-gradient(circle,rgba(255,46,154,0.16),transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-[24%] bottom-[1%] h-[7%] rounded-[50%] bg-rose-deep/20 blur-xl"
      />

      <div className="relative aspect-square w-full [filter:drop-shadow(0_18px_26px_rgba(194,0,95,0.16))]">
        <div
          className="absolute inset-0 bg-gradient-to-br from-blush-strong via-rose-soft/80 to-rose/60"
          style={{ clipPath: `url(#${clipId})` }}
        />

        <div
          className="absolute inset-[3%]"
          style={{ clipPath: `url(#${clipId})` }}
        >
          <div className="absolute inset-0 bg-white" />
          <div
            className="absolute inset-[5%]"
            style={{ clipPath: `url(#${clipId})` }}
          >
            {failed ? (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-blush via-surface to-blush-strong">
                <Lily size={260} animated className="h-[78%] w-[78%]" />
              </div>
            ) : (
              <img
                src={src}
                alt={alt}
                onError={() => setFailed(true)}
                className="h-full w-full object-cover"
              />
            )}
          </div>
        </div>
      </div>

      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={HEART_PATH} />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

export default HeartPortrait;

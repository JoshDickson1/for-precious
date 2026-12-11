type Bit = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  spin: number;
  color: string;
};

/**
 * A tiny canvas burst. Kept framework-free so any component can call it from a
 * click handler without shipping a confetti dependency.
 */
export function fireConfetti(origin?: { x: number; y: number }) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:80";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }

  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.scale(dpr, dpr);

  const x0 = origin?.x ?? width / 2;
  const y0 = origin?.y ?? height * 0.55;
  const colors = ["#FF2E9A", "#C2005F", "#F9CFE4", "#B7791F", "#FFD34D"];
  const bits: Bit[] = Array.from({ length: 170 }, (_, index) => ({
    x: x0,
    y: y0,
    vx: (Math.random() - 0.5) * 13,
    vy: -Math.random() * 17 - 4,
    spin: Math.random() * 6,
    color: colors[index % colors.length],
  }));

  let frame = 0;
  const draw = () => {
    frame += 1;
    ctx.clearRect(0, 0, width, height);
    for (const bit of bits) {
      bit.x += bit.vx;
      bit.y += bit.vy;
      bit.vy += 0.38;
      bit.vx *= 0.985;
      if (bit.vy > 4) bit.vy = 4;
      bit.spin += 0.2;
      ctx.fillStyle = bit.color;
      ctx.fillRect(bit.x, bit.y, 7, 11 * Math.abs(Math.cos(bit.spin)) + 2);
    }
    if (frame < 220) {
      requestAnimationFrame(draw);
    } else {
      canvas.remove();
    }
  };
  requestAnimationFrame(draw);
}

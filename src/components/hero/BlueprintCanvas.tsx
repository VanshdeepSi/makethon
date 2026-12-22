import { useEffect, useRef, type RefObject } from "react";
import { canvasLoop, reduce } from "../../lib/scroll";
export type Burst = (
  x: number,
  y: number,
  colors: string[],
  count: number,
) => void;
type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  born: number;
  life: number;
};
export default function BlueprintCanvas({
  burst,
}: {
  burst: RefObject<Burst>;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!,
      particles: Particle[] = [];
    let dirty = true;
    let x = -200,
      y = -200,
      last = 0;
    function move(e: PointerEvent) {
      if (
        reduce.matches ||
        canvas.closest("[inert]") ||
        scrollY > canvas.clientHeight
      )
        return;
      dirty = true;
      const cy = e.clientY - canvas.getBoundingClientRect().top;
      if (
        x >= 0 &&
        Math.hypot(x - e.clientX, y - cy) > 8 &&
        e.pointerType === "mouse"
      ) {
        particles.push({
          x,
          y,
          vx: Math.random() - 0.5,
          vy: -0.5,
          color: Math.random() > 0.45 ? "#1f3df0" : "#ffd500",
          born: performance.now(),
          life: 280,
        });
      }
      x = e.clientX;
      y = cy;
    }
    burst.current = (cx, cy, colors, count) => {
      if (reduce.matches) return;
      const top = canvas.getBoundingClientRect().top;
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2,
          s = count === 6 ? 2 + Math.random() * 4 : Math.random() * 16;
        particles.push({
          x: cx,
          y: cy - top,
          vx: s * Math.cos(a),
          vy: s * Math.sin(a) - 4,
          color: colors[i % colors.length],
          born: performance.now(),
          life: count === 6 ? 420 : 1750,
        });
      }
    };
    window.addEventListener("pointermove", move);
    const stop = canvasLoop(
      canvas,
      (ctx, w, h, t) => {
        dirty = false;
        const dt = Math.min(2, (t - last) / 16.67);
        last = t;
        for (let i = 0; i < w; i += 40)
          for (let j = 0; j < h; j += 40) {
            const a = 1 - Math.hypot(x - i, y - j) / 130;
            if (a <= 0) continue;
            ctx.fillStyle = "rgba(31,61,240," + 0.55 * a + ")";
            const r = 2 + Math.round(a * 6);
            ctx.fillRect(i - r, j, 2 * r + 1, 1);
            ctx.fillRect(i, j - r, 1, 2 * r + 1);
          }
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          if (t - p.born > p.life) {
            particles.splice(i, 1);
            continue;
          }
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += dt * 0.26;
          ctx.fillStyle = p.color;
          const size =
            p.life === 280 ? Math.ceil(6 * (1 - (t - p.born) / p.life)) : 7;
          ctx.fillRect(p.x, p.y, size, size);
        }
      },
      () => dirty || particles.length > 0,
    );
    return () => {
      stop();
      removeEventListener("pointermove", move);
    };
  }, [burst]);
  return (
    <canvas
      aria-hidden="true"
      ref={ref}
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
    />
  );
}

"use client";

// Ported verbatim from Makeathon prototype src/components/sections/PrizesSection.tsx (Trophy).
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotion, canvasLoop, reduce } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

export function TrophyCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const reveal = useRef({ fraction: 1 });

  useMotion(ref, () => {
    gsap.from(reveal.current, {
      fraction: 0,
      ease: "none",
      scrollTrigger: {
        trigger: ref.current,
        start: "top 92%",
        end: "center 62%",
        scrub: 0.18,
      },
    });
  });

  useEffect(() => {
    const canvas = ref.current!;
    let angle = 0.12,
      velocity = 0,
      last = 0,
      x = 0,
      drag = false;

    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        velocity = Math.max(
          -0.07,
          Math.min(0.07, self.getVelocity() * 0.000018),
        );
      },
    });

    const onDown = (e: PointerEvent) => {
      drag = true;
      canvas.setPointerCapture(e.pointerId);
      x = e.clientX;
    };
    const onMove = (e: PointerEvent) => {
      if (drag) {
        angle -= (e.clientX - x) * 0.015;
        x = e.clientX;
      }
    };
    const onLost = () => {
      drag = false;
    };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("lostpointercapture", onLost);
    canvas.addEventListener("pointerup", onLost);

    const rings = [
      [-103, 66],
      [-94, 66],
      [-91, 61],
      [-66, 59],
      [-39, 53],
      [-19, 42],
      [-6, 28],
      [0, 12],
      [7, 13],
      [11, 8],
      [44, 8],
      [52, 14],
      [64, 36],
      [69, 36],
      [71, 48],
      [92, 48],
      [95, 55],
      [102, 55],
    ];

    const stop = canvasLoop(canvas, (ctx, w, h, t) => {
      const scale = Math.min(w / 280, h / 255);
      const dt = last ? Math.min(2, (t - last) / 16.67) : 1;
      if (!drag && !reduce.matches) {
        angle += (0.006 + velocity) * dt;
      }
      velocity *= 0.93;
      last = t;
      ctx.save();
      ctx.translate(w / 2, h / 2);
      ctx.scale(scale, scale);

      function vertex(vx: number, vy: number, vz: number) {
        const X = vx * Math.cos(angle) - vz * Math.sin(angle),
          Z = vz * Math.cos(angle) + vx * Math.sin(angle),
          k = 500 / (500 - Z);
        return [X * k, (vy + Z * 0.22) * k, Z] as const;
      }
      function line(a: ReturnType<typeof vertex>, b: typeof a) {
        ctx.strokeStyle = a[2] + b[2] < 0 ? "#eab30870" : "#ffda66";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
        ctx.stroke();
      }
      function point(i: number, j: number) {
        const [y, r] = rings[i],
          a = (Math.PI * j) / 12;
        return vertex(Math.cos(a) * r, y, Math.sin(a) * r);
      }

      const frac = reduce.matches ? 1 : reveal.current.fraction;
      rings.forEach((_, i) => {
        if (1 - (i + 1) / rings.length > frac) return;
        for (let j = 0; j < 24; j++) {
          line(point(i, j), point(i, j + 1));
          if (i) line(point(i - 1, j), point(i, j));
        }
      });

      for (const side of [-1, 1]) {
        const handle = (i: number, j: number) => {
          const a = (i * Math.PI) / 22,
            b = (j * Math.PI) / 4,
            r = 6 * Math.cos(b);
          return vertex(
            side * (55 + (43 + r) * Math.sin(a) - (12 * i) / 22),
            -55 - (32 + r) * Math.cos(a),
            6 * Math.sin(b),
          );
        };
        for (let i = 0; i < 22 * Math.max(0, (frac - 0.7) / 0.3); i++) {
          for (let j = 0; j < 8; j++) {
            line(handle(i, j), handle(i + 1, j));
            line(handle(i, j), handle(i, j + 1));
          }
        }
      }
      ctx.restore();
    });

    return () => {
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("lostpointercapture", onLost);
      canvas.removeEventListener("pointerup", onLost);
      st.kill();
      stop();
    };
  }, []);

  return (
    <canvas
      className={`trophy ${className}`}
      role="img"
      aria-label="3D wireframe gold trophy. Drag horizontally to rotate."
      ref={ref}
    />
  );
}

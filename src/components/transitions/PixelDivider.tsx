"use client";

// Ported verbatim from Makeathon prototype SponsorsSection.tsx (.tile-wave pixel divider).
import { useRef, type CSSProperties } from "react";
import gsap from "gsap";
import { useMotion } from "@/lib/scroll";

export function PixelDivider({
  fill = "#191e31",
  accent = "#2563eb",
  gold = "#eab308",
  flip = false,
  className = "",
}: {
  fill?: string;
  accent?: string;
  gold?: string;
  flip?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(ref, () => {
    gsap.from(ref.current!.querySelectorAll("i"), {
      scaleY: 0.01,
      transformOrigin: flip ? "top" : "bottom",
      stagger: { amount: 0.45, from: "center" },
      ease: "steps(5)",
      duration: 0.5,
      scrollTrigger: {
        trigger: ref.current,
        start: "top 95%",
        end: "top 48%",
        scrub: 0.16,
      },
    });
  });

  return (
    <div
      ref={ref}
      className={`tile-wave-wrap ${flip ? "tile-wave-flip" : ""} ${className}`}
      style={
        {
          "--wave-fill": fill,
          "--wave-accent": accent,
          "--wave-gold": gold,
        } as CSSProperties
      }
      aria-hidden="true"
    >
      <div className="tile-wave">
        {Array.from({ length: 40 }, (_, i) => (
          <i
            key={i}
            style={{ height: 18 + ((i * i * 13 + i * 19) % 37) * 2 + "%" }}
          />
        ))}
      </div>
    </div>
  );
}

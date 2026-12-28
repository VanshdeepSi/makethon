"use client";

// Ported verbatim from Makeathon prototype Footer.tsx (cobalt-blue READY TO BUILD? confetti band),
// wired directly to the official Makeathon 9.0 Devfolio registration URL.
import { useRef } from "react";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import { useMotion } from "@/lib/scroll";
import { event } from "@/config/event";

export function FinaleCta() {
  const ref = useRef<HTMLElement>(null);

  useMotion(ref, () => {
    const scope = ref.current!;
    gsap
      .timeline({
        scrollTrigger: {
          trigger: scope,
          start: "top 95%",
          end: "center 55%",
          scrub: 0.16,
        },
      })
      .from(scope.querySelectorAll(".confetti i"), {
        x: (i) => (i % 2 ? 1 : -1) * -80,
        y: 120,
        scale: 0.05,
        rotation: (i) => (i % 2 ? 215 : -215),
        duration: 0.5,
        stagger: 0.014,
        ease: "power3.out",
      })
      .from(
        scope.querySelector("h2"),
        { y: 24, opacity: 0.2, duration: 0.35, ease: "back.out(1.6)" },
        0.04,
      );
  });

  return (
    <section ref={ref} className="confetti-finale" aria-labelledby="finale-title">
      <div className="wrap confetti-finale-inner">
        <div className="confetti" aria-hidden="true">
          {Array.from({ length: 28 }, (_, i) => (
            <i
              key={i}
              style={{
                [i % 2 ? "right" : "left"]: ((i * 7) % 16) + "%",
                top: ((i * 13) % 84) + "%",
                rotate: ((i * 43) % 130) + "deg",
              }}
            />
          ))}
        </div>
        <p className="finale-kicker">30–31 JAN 2027 · THAPAR INSTITUTE</p>
        <h2 id="finale-title">Ready to build?</h2>
        <p className="finale-sub">Free team registration for 2–4 students on Devfolio.</p>
        <a
          className="finale-btn"
          href={event.devfolioUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Apply on Devfolio <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}

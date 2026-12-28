"use client";

// Ported from Makeathon prototype PixelArt.tsx (Banners) + HeroSection.tsx scroll scrub.
import { useRef } from "react";
import gsap from "gsap";
import { useMotion } from "@/lib/scroll";

const RIBBON_TOP = "MAKEATHON 9.0 • 24-HOUR HACKATHON • BUILD • BREAK • SHIP • THAPAR INSTITUTE • ";
const RIBBON_BOTTOM = "BUILD • BREAK • SHIP • 30–31 JAN 2027 • PATIALA • MLH 2027 SEASON • ";

export function HeroMarquee() {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(ref, () => {
    const spans = ref.current!.querySelectorAll(".marquee-track");
    gsap.to(spans, {
      xPercent: (i) => (i ? -14 : 14),
      ease: "none",
      scrollTrigger: {
        trigger: ref.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });
  });

  return (
    <div ref={ref} className="banners-band" aria-hidden="true">
      <div className="banners">
        <div className="banner-navy">
          <span className="marquee-track">{RIBBON_TOP.repeat(8)}</span>
        </div>
        <div className="banner-cobalt">
          <span className="marquee-track">{RIBBON_BOTTOM.repeat(8)}</span>
        </div>
      </div>
    </div>
  );
}

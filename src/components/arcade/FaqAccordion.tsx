"use client";

// Official Makeathon 9.0 FAQ (HI! monitor mascot + all 11 official FAQs + ThaparLinks)
// upgraded with GSAP Flip smooth accordion expansion from prototype FaqSection.tsx.
import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { reduce, useMotion } from "@/lib/scroll";
import { event, faqs } from "@/config/event";
import { SocialLinks } from "@/components/SocialLinks";
import { ThaparLink } from "@/components/ThaparLink";

gsap.registerPlugin(Flip);

function withThaparLinks(text: string) {
  return text.split(event.institute).flatMap((part, i) =>
    i === 0 ? [part] : [<ThaparLink key={i} />, part],
  );
}

export function FaqAccordion() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(-1);

  useMotion(ref, () => {
    const sheets = ref.current!.querySelectorAll(".faq-sheet");
    gsap.from(sheets, {
      clipPath: "inset(0 0 92% 0)",
      transformOrigin: "top",
      scaleY: 0.28,
      ease: "back.out(1.2)",
      stagger: 0.04,
      scrollTrigger: {
        trigger: ref.current!.querySelector(".help-files"),
        start: "top 88%",
        end: "top 38%",
        scrub: 0.13,
      },
    });
  });

  function toggle(i: number) {
    const els = ref.current!.querySelectorAll(".faq-sheet, .faq-sheet button");
    const state = Flip.getState(els);
    flushSync(() => setOpen(open === i ? -1 : i));
    if (!reduce.matches) {
      Flip.from(state, {
        duration: 0.42,
        scale: true,
        nested: true,
        ease: "back.out(1.2)",
      });
    }
  }

  return (
    <section
      ref={ref}
      id="faq"
      className="help-desk wrap"
      aria-labelledby="faq-title"
    >
      <header className="faq-mascot-col">
        <div className="mascot-frame">
          <Image
            src="/pixel/monitor.png"
            alt=""
            width={112}
            height={112}
            unoptimized
          />
        </div>
        <h2 id="faq-title">FAQ</h2>
        <p>Have another question?</p>
        <a href={`mailto:${event.email}`}>{event.email}</a>
        <SocialLinks />
      </header>

      <div className="help-files faq-flip-stack">
        {faqs.map((f, i) => (
          <div className="faq-sheet" key={f.q}>
            <button
              type="button"
              onClick={() => toggle(i)}
              aria-expanded={open === i}
              aria-controls={"answer-" + i}
            >
              <span>{f.q}</span>
              <b aria-hidden="true">+</b>
            </button>
            <div id={"answer-" + i} hidden={open !== i} className="faq-answer">
              <p>{withThaparLinks(f.a)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

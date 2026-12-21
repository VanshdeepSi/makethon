import { useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { reduce, useMotion } from "../../lib/scroll";
import { flushSync } from "react-dom";
gsap.registerPlugin(Flip);
const questions = [
  [
    "Where and when is Makeathon 9.0?",
    "Join us on 30–31 January 2027 at Thapar Institute of Engineering and Technology in Patiala, Punjab. Check-in starts at 9 AM IST on Saturday.",
  ],
  [
    "What can I build?",
    "Choose any of the six tracks, from autonomous agents to climate tech. Show the judges a working demo and explain the problem you set out to solve.",
  ],
  [
    "How do I prepare for my first hackathon?",
    "First-time builders can start with one small feature, find teammates with complementary skills and take a rough demo to the mentor round.",
  ],
  [
    "What should I bring?",
    "Pack a laptop, charger, student ID and any hardware your prototype needs. Bring a water bottle and a warm layer for the overnight session.",
  ],
  [
    "How do I get my Hacker Pass?",
    "Select Register, enter your details and download the PNG. The pass is a personal keepsake made on your device. Follow MLSC TIET for official application and admission details.",
  ],
  [
    "What rules apply at the event?",
    "Everyone at Makeathon follows the MLH Code of Conduct. You can find the full policy in the footer.",
  ],
];
export default function FaqSection() {
  const ref = useRef<HTMLElement>(null),
    [open, setOpen] = useState(-1);
  useMotion(ref, () => {
    gsap.from(".sheet", {
      clipPath: "inset(0 0 95% 0)",transformOrigin:"top",scaleY:.2,ease:"back.out(1.3)",
      stagger: 0.07,
      scrollTrigger: { trigger: ".sheet", start: "top 86%",end:"top 40%",scrub:.13 },
    });
  });
  function toggle(i: number) {
    const els = ref.current!.querySelectorAll(".sheet, .sheet button");
    const state = Flip.getState(els);
    flushSync(() => setOpen(open === i ? -1 : i));
    if (!reduce.matches)
      Flip.from(state, {
        duration: 0.48,
        scale: true,
        nested: true,
        ease: "back.out(1.25)",
      });
  }
  return (
    <section ref={ref} id="faq" data-surface="paper" className="paper">
      <div className="wrap">
        <h2>FAQs</h2>
        {questions.map(([q, a], i) => (
          <div className="sheet" key={q}>
            <button
              onClick={() => toggle(i)}
              aria-expanded={open === i}
              aria-controls={"answer-" + i}
            >
              {q}
              <span>+</span>
            </button>
            <p id={"answer-" + i} hidden={open !== i}>
              {a}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

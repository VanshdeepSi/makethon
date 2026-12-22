import { useRef } from "react";
import gsap from "gsap";
import { useMotion } from "../../lib/scroll";
import { ArrowRight, RotateCcw } from "lucide-react";
import type { Actions } from "./Navbar";
import { contact, conduct } from "../../lib/event";
import Wordmark from "../hero/Wordmark";
export default function Footer({ register, replay }: Actions) {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, () => {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: ".signoff",
          start: "top 97%",
          end: "clamp(top 55%)",
          scrub: 0.15,
        },
      })
      .from(".signoff .key-slot,.signoff .stamp", {
        yPercent: 90,
        scale: 0.2,
        rotation: (i) => (i % 2 ? 1 : -1) * 30,
        opacity: 0,
        duration: 0.39,
        ease: "back.out(1.6)",
        stagger: 0.041,
      })
      .from(
        ".confetti i",
        {
          x: (i) => (i % 2 ? 1 : -1) * -80,
          y: 130,
          scale: 0.03,
          rotation: (i) => (i % 2 ? 215 : -215),
          duration: 0.5,
          stagger: 0.014,
          ease: "power3.out",
        },
        0.06,
      )
      .from(
        ".title-block",
        { scaleX: 0, transformOrigin: "left", duration: 0.34 },
        0.14,
      )
      .from(
        ".title-block > *",
        { clipPath: "inset(0 100% 0 0)", duration: 0.32, stagger: 0.08 },
        0.35,
      );
  });
  return (
    <footer id="finish" ref={ref} className="blueprint" data-surface="blue">
      <div className="wrap">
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
        <h2>Ready to build?</h2>
        <button className="switch" onClick={register}>
          REGISTER NOW <ArrowRight />
        </button>
        <div className="signoff">
          <Wordmark />
        </div>
        <div className="title-block">
          <div>PROJECT: MAKEATHON 9.0</div>
          <div>ORGANIZER: MLSC TIET</div>
          <div>VENUE: THAPAR INSTITUTE, PATIALA</div>
          <a href="https://maps.google.com/?q=30.3564,76.3647">
            COORDS: 30.3564° N, 76.3647° E
          </a>
        </div>
        <div className="footlinks">
          <a href={conduct}>MLH Code of Conduct</a>
          <a href={contact}>MLSC TIET</a>
          <a href="https://linktr.ee/MLSCTIET">Social links</a>
          <button onClick={replay}>
            <RotateCcw size={17} />
            REPLAY 3D INTRO
          </button>
        </div>
      </div>
    </footer>
  );
}

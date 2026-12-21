import { useLayoutEffect, useRef } from "react";
import {
  ArrowRight,
  MapPin,
  CalendarDays,
  ChevronsDown,
  Layers3,
} from "lucide-react";
import gsap from "gsap";
import { go, reduce, useMotion } from "../../lib/scroll";
import { sfx } from "../../lib/audio";
import BlueprintCanvas, { type Burst } from "./BlueprintCanvas";
import KeycapTile, { word, colors } from "./KeycapTile";
import Drafts from "./Drafts";
export default function HeroSection({
  register,

}: {
  register: () => void;

}) {
  const root = useRef<HTMLElement>(null),
    burst = useRef<Burst>(() => {}),
    activated = useRef(new Set<number>());
  function celebrate() {
    burst.current(innerWidth / 2, innerHeight * 0.48, colors, 170);
    sfx("up");
    activated.current.clear();
  }
  function hit(i: number) {
    const key = root.current!.querySelectorAll<HTMLButtonElement>(".key")[i],
      rect = key.getBoundingClientRect();
    if (!reduce.matches)
      key.animate(
        [
          { transform: "translate(5px,5px)" },
          { transform: "translate(5px,5px)" },
        ],
        { duration: 155 },
      );
    key.classList.add("pressed");
    setTimeout(() => key.classList.remove("pressed"), 155);
    sfx("key");
    burst.current(rect.left + rect.width * 0.5, rect.top + 12, [colors[i]], 6);
    activated.current.add(i);
    if (activated.current.size === 9) celebrate();
  }
  useLayoutEffect(() => {
    const el = root.current!;
    function type(e: KeyboardEvent) {
      if (
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        e.repeat ||
        document.querySelector("dialog[open]") ||
        el.getBoundingClientRect().bottom < innerHeight * 0.45
      )
        return;
      if (e.key === "9") {
        celebrate();
        return;
      }
      const l = e.key.toUpperCase();
      if (l.length !== 1 || !word.includes(l)) return;
      const i = [...word].findIndex(
        (v, i) => v === l && !activated.current.has(i),
      );
      hit(i < 0 ? word.indexOf(l) : i);
    }
    window.addEventListener("keydown", type);
    return () => {

      removeEventListener("keydown", type);
    };
  }, []);
  useMotion(root, (compact) => {
    gsap.to(".key-depth", {
      yPercent: (i) => -70 - (i % 3) * (compact?34:65), xPercent:i=>(i-4)*(compact?4:10),
      rotation: (i) => (i - 4) * 6,
      scrollTrigger: {
        start:()=>innerHeight*.055,end:()=>root.current!.offsetHeight*.65,
        scrub: true,
      },
    });
  });
  return (
    <section
      id="hero-section"
      data-surface="blue"
      ref={root}
      className="blueprint hero"
    >
      <BlueprintCanvas burst={burst} />
      <Drafts />
      <div className="hero-content">
        <div className="present">
          <i />
          MLSC TIET PRESENTS
          <i />
        </div>
        <h1 className="sr-only">MAKEATHON 9.0</h1>
        <div className="keys">
          {Array.from(word, (_, i) => (
            <KeycapTile key={i} index={i} hit={hit} />
          ))}
        </div>
        <div className="stamp">
          <i />
          9.0
          <i />
        </div>
        <div className="date">
          <CalendarDays strokeWidth={2.6} />
          30–31 JANUARY 2027
        </div>
        <div className="location">
          <MapPin size={17} strokeWidth={2.5} /> THAPAR INSTITUTE OF ENGINEERING
          AND TECHNOLOGY, PATIALA
        </div>
        <div className="actions">
          <button className="switch" onClick={register}>
            REGISTER NOW <ArrowRight />
          </button>
          <button className="outline-btn" onClick={() => go("Tracks")}>
            <Layers3 size={19} /> EXPLORE TRACKS
          </button>
        </div>
      </div>
      <button className="scroll-hint" onClick={() => go("About")}>
        SCROLL TO START
        <ChevronsDown size={19} />
      </button>
    </section>
  );
}

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { go, useMotion } from "../../lib/scroll";
import { sfx } from "../../lib/audio";
import BlueprintCanvas, { type Burst } from "./BlueprintCanvas";
import Wordmark, { word } from "./Wordmark";
import { Banners, DesktopArt, PointerPair } from "./PixelArt";

const colors = ["#1f3df0", "#ffd500", "#0b1030"];

export default function HeroSection({ register }: { register: () => void }) {
  const root = useRef<HTMLElement>(null),
    burst = useRef<Burst>(() => {}),
    activated = useRef(new Set<number>());

  function celebrate() {
    burst.current(innerWidth / 2, innerHeight * 0.48, colors, 130);
    sfx("up");
    activated.current.clear();
  }

  function hit(i: number) {
    const key = root.current!.querySelectorAll<HTMLButtonElement>(".key")[i],
      rect = key.getBoundingClientRect();
    key.classList.add("pressed");
    setTimeout(() => key.classList.remove("pressed"), 155);
    sfx("key");
    burst.current(rect.left + rect.width * 0.5, rect.top + 12, colors, 6);
    activated.current.add(i);
    if (activated.current.size === word.length) celebrate();
  }

  useLayoutEffect(() => {
    const el = root.current!;
    function type(e: KeyboardEvent) {
      if (
        el.closest("[inert]") ||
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
    return () => removeEventListener("keydown", type);
  }, []);

  useMotion(root, (compact) => {
    gsap.to(".key-depth", {
      yPercent: (i) => -36 - (i % 3) * (compact ? 10 : 26),
      rotation: (i) => (i - 4) * (compact ? 1.5 : 3),
      ease: "none",
      scrollTrigger: {
        trigger: ".keys",
        start: "top 18%",
        end: "bottom top",
        scrub: true,
      },
    });
    gsap.to(".banners span", {
      xPercent: (i) => (i ? -13 : 13),
      ease: "none",
      scrollTrigger: {
        trigger: root.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
    const scene = root.current!;
    const icons = [
      ...scene.querySelectorAll(".code-window,.smile,.hand,.cursor-art"),
    ];
    gsap.to(icons, {
      yPercent: (i) => (i < 2 ? -85 : 60),
      rotation: (i) => (i % 2 ? 24 : -22),
      ease: "none",
      scrollTrigger: {
        trigger: scene,
        start: "top top",
        end: "center top",
        scrub: true,
      },
    });
    if (compact) return;
    const motions = icons.map((icon, i) => {
      const params = { duration: 0.65, ease: "power3.out" };
      const moveX = gsap.quickTo(icon, "x", params),
        moveY = gsap.quickTo(icon, "y", params);
      const depth = [-17, 21, 9, -8][i];
      return (x: number, y: number) => {
        moveX(x * depth);
        moveY(y * depth);
      };
    });
    function follow(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      const x = (event.clientX / innerWidth) * 2 - 1,
        y = (event.clientY / innerHeight) * 2 - 1;
      motions.forEach((move) => move(x, y));
    }
    function settle() {
      motions.forEach((move) => move(0, 0));
    }
    scene.addEventListener("pointermove", follow);
    scene.addEventListener("pointerleave", settle);
    return () => {
      scene.removeEventListener("pointermove", follow);
      scene.removeEventListener("pointerleave", settle);
    };
  });

  return (
    <section
      id="hero-section"
      data-surface="paper"
      ref={root}
      className="paper hero"
    >
      <BlueprintCanvas burst={burst} />
      <div className="hero-content">
        <DesktopArt />
        <div className="present">MLSC TIET PRESENTS</div>
        <h1 className="sr-only">MAKEATHON 9.0</h1>
        <div className="keys">
          <Wordmark hit={hit} />
          <PointerPair />
        </div>
        <div className="date">36-HOUR HACKATHON</div>
        <div className="location">
          <time dateTime="2027-01-30">30–31 JAN 2027</time>
          <i aria-hidden="true" />
          <abbr title="Thapar Institute of Engineering and Technology, Patiala">
            TIET PATIALA
          </abbr>
        </div>
        <div className="actions">
          <button className="switch" onClick={register}>
            REGISTER NOW
          </button>
          <button className="outline-btn" onClick={() => go("Tracks")}>
            EXPLORE TRACKS
          </button>
        </div>
      </div>
      <Banners />
    </section>
  );
}

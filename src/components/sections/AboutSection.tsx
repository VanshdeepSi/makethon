import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CodeIcon, Cursor } from "../hero/PixelArt";
import { useMotion } from "../../lib/scroll";
const remaining = () =>
  Math.max(
    0,
    Math.floor((Date.parse("2027-01-30T09:00:00+05:30") - Date.now()) / 1000),
  );
function Countdown() {
  const [s, set] = useState(remaining);
  useEffect(() => {
    const id = setInterval(() => set(remaining()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="flaps">
      {["Days", "Hours", "Mins", "Secs"].map((unit, i) => (
        <div key={unit}>
          <div>
            <b key={s - (s % [86400, 3600, 60, 1][i])}>
              {String(
                Math.floor(s / [86400, 3600, 60, 1][i]) % [1000, 24, 60, 60][i],
              ).padStart(2, "0")}
            </b>
          </div>
          {unit}
        </div>
      ))}
    </div>
  );
}
export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, () => {
    const numbers = ref.current!.querySelectorAll(".stats strong");
    const count = { editions: 0, hours: 0, builders: 0, prizes: 0 };
    gsap.to(count, {
      editions: 9,
      hours: 36,
      builders: 1000,
      prizes: 5,
      duration: 1.15,
      scrollTrigger: {
        trigger: ".stats",
        start: "top 90%",
        toggleActions: "play none none reset",
      },
      onUpdate() {
        const values = [
          Math.round(count.editions),
          Math.round(count.hours),
          Math.round(count.builders).toLocaleString("en-IN") + "+",
          "\u20b9" + Math.round(count.prizes) + "L+",
        ];
        numbers.forEach((n, i) => (n.textContent = String(values[i])));
      },
    });

    const open = gsap.timeline({
      scrollTrigger: {
        trigger: ".app-launch",
        start: "top 98%",
        end: "top 30%",
        scrub: 0.16,
      },
    });
    open
      .fromTo(
        ".shortcut",
        { autoAlpha: 1, scale: 1 },
        { scale: 0.82, duration: 0.09, yoyo: true, repeat: 1 },
        0.18,
      )
      .fromTo(
        ".launch-pointer",
        { autoAlpha: 1, x: "32vw", y: -54 },
        { x: 0, y: 0, duration: 0.24, ease: "power2.out" },
        0,
      )
      .fromTo(
        ".click-rays",
        { autoAlpha: 1, scale: 0 },
        { scale: 1.6, autoAlpha: 0, duration: 0.3 },
        0.2,
      )
      .to(".shortcut", { autoAlpha: 0, scale: 0.5, duration: 0.13 }, 0.31)
      .fromTo(
        ".window-echo",
        { scaleX: 0.08, scaleY: 0.06, autoAlpha: 1 },
        {
          scale: 1,
          autoAlpha: 0,
          stagger: 0.07,
          duration: 0.44,
          ease: "power2.out",
          immediateRender: false,
        },
        0.27,
      )
      .from(
        ".window",
        {
          scaleX: 0.08,
          scaleY: 0.06,
          autoAlpha: 0,
          duration: 0.46,
          ease: "power3.out",
        },
        0.35,
      )
      .to(
        ".launch-pointer",
        {
          x: "36vw",
          y: -12,
          rotation: 14,
          duration: 0.53,
          ease: "power2.inOut",
        },
        0.28,
      )
      .to(".launch-pointer", { scale: 0, autoAlpha: 0, duration: 0.22 }, 0.72)
      .from(
        ".window article h2,.window article p",
        { clipPath: "inset(0 100% 0 0)", duration: 0.26, stagger: 0.07 },
        0.4,
      );
    gsap.from(".flaps > div", {
      scaleY: 0.03,
      transformOrigin: "center",
      stagger: 0.075,
      duration: 0.36,
      ease: "back.out(1.65)",
      scrollTrigger: {
        trigger: ".flaps",
        start: "top 85%",
        toggleActions: "play none none reset",
      },
    });
    gsap.from(".ruler", {
      scaleX: 0,
      transformOrigin: "left",
      scrollTrigger: {
        trigger: ".ruler",
        start: "top 94%",
        end: "top 72%",
        scrub: 0.12,
      },
    });
  });
  return (
    <section id="about" ref={ref} data-surface="paper" className="paper">
      <div className="wrap">
        <div className="app-launch">
          <div className="shortcut" aria-hidden="true">
            <CodeIcon />
            <span>ABOUT.EXE</span>
          </div>
          <div className="launch-pointer" aria-hidden="true">
            <i className="click-rays" />
            <Cursor />
          </div>
          {[0, 1, 2].map((i) => (
            <i className="window-echo" aria-hidden key={i} />
          ))}
          <div className="window">
            <div className="titlebar">
              <span>▣　MAKEATHON_9.SYS</span>
              <span aria-hidden>━　□　×</span>
            </div>
            <article>
              <div>
                <h2>About Makeathon</h2>
                <p>
                  For 36 hours, Thapar’s campus becomes a workshop. Find a team,
                  pick a problem and build a working prototype alongside
                  students from across India.
                </p>
                <p>
                  MLSC TIET hosts the ninth edition in Patiala as part of the
                  MLH 2027 season.
                </p>
              </div>
              <div className="timer">
                <small>COUNTDOWN TO CHECK-IN</small>
                <Countdown />
                <small>30 JAN 2027　//　09:00 IST</small>
              </div>
            </article>
            <div className="ruler" />
            <div className="stats">
              {["9 Editions", "36 Hours", "1,000+ Builders", "₹5L+ Prizes"].map(
                (s) => (
                  <div key={s}>
                    <strong>{s.split(" ")[0]}</strong>
                    {s.split(" ")[1]}
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

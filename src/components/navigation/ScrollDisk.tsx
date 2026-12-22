import { useLayoutEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { anchor, go, scrubPage, sections } from "../../lib/scroll";
import { sfx } from "../../lib/audio";

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 7" width="14" fill="currentColor">
      <path d="M5 0h2v1h1v1h1v1h1v1h1v1h1v2H0V5h1V4h1V3h1V2h1V1h1Z" />
    </svg>
  );
}

// The native range supplies touch capture and a focusable, keyboard-driven
// slider. Its transparent thumb follows the same travel as the pixel face.
export default function ScrollDisk({ intro }: { intro: boolean }) {
  const bar = useRef<HTMLElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const offsets = useRef<number[]>([]);
  useLayoutEffect(() => {
    const el = bar.current!;
    const slider = input.current!;
    const progress = el.querySelector("b")!;
    const label = el.querySelector("span")!;
    const stops = [...sections.map(anchor), "finish"].map((id) =>
      document.getElementById(id)!,
    );
    const marks = el.querySelectorAll<HTMLElement>(".disk-marks i");
    const names = ["Home", ...sections.slice(1), "Finish"];
    let current = -1;
    let lastPct = -1;
    function update(st: ScrollTrigger) {
      const pct = Math.round(st.progress * 100);
      const section = Math.max(
        0,
        offsets.current.findLastIndex((y) => y <= scrollY + 3),
      );
      el.style.setProperty("--travel", String(st.progress));
      slider.value = String(Math.round(st.progress * 10000));
      if (lastPct !== pct || current !== section) {
        label.textContent = names[section];
        progress.textContent = pct + "%";
        slider.setAttribute(
          "aria-valuetext",
          names[section] + ", " + pct + "%",
        );
        lastPct = pct;
        current = section;
      }
    }
    function measure(st: ScrollTrigger) {
      const max = Math.max(1, st.end);
      slider.setAttribute(
        "aria-orientation",
        el.clientWidth > el.clientHeight ? "horizontal" : "vertical",
      );
      offsets.current = stops.map((node) => Math.min(max, node.offsetTop));
      marks.forEach((mark, i) =>
        mark.style.setProperty(
          "--stop",
          (100 * offsets.current[i + 1]) / max + "%",
        ),
      );
      update(st);
    }
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onRefresh: measure,
      onUpdate: update,
    });
    measure(st);
    return () => st.kill();
  }, []);

  function step(direction: number) {
    const stops = offsets.current;
    const next =
      direction > 0
        ? stops.findIndex((y) => y > scrollY + 4)
        : stops.findLastIndex((y) => y < scrollY - 4);
    if (next < 0) return;
    sfx("key");
    go(sections[next] ?? "finish");
  }
  return (
    <aside
      ref={bar}
      className="scroll-disk"
      aria-label="Page scroller"
      inert={intro}
    >
      <button onClick={() => step(-1)} aria-label="Previous section">
        <Arrow />
      </button>
      <div className="disk-track">
        <div className="disk-fill" />
        <div className="disk-marks">
          {sections.slice(1).map((name) => (
            <i key={name} />
          ))}
          <div className="disk-thumb">
            <img src="/smile.svg" alt="" width="22" height="22" />
          </div>
        </div>
        <input
          ref={input}
          aria-label="Scroll through sections"
          type="range"
          min="0"
          max="10000"
          defaultValue="0"
          onInput={(e) => scrubPage(e.currentTarget.valueAsNumber / 10000)}
          onKeyDown={(e) => {
            const delta = ["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key)
              ? -1
              : ["ArrowDown", "ArrowRight", "PageDown"].includes(e.key)
                ? 1
                : 0;
            if (delta) {
              e.preventDefault();
              step(delta);
            }
          }}
        />
      </div>
      <button onClick={() => step(1)} aria-label="Next section">
        <Arrow />
      </button>
      <div className="disk-status" aria-hidden="true">
        <span />
        <b />
      </div>
    </aside>
  );
}

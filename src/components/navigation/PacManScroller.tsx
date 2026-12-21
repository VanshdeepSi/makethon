import { useLayoutEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { anchor, sections, go, reduce } from "../../lib/scroll";
import { sfx } from "../../lib/audio";

// A hinged, pixel-art grabber and a little two-antenna arcade bug.
export function Grabber() {
  return (
    <svg
      viewBox="0 0 24 22"
      width="24"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <g fill="#FFC627">
        <path d="M2 4h4V1h14v3h3v4H10v3H1V6h1z" />
        <path className="jaw" d="M1 10h9v4h13v4h-3v3H6v-3H2v-3H1z" />
      </g>
      <path d="M11 3h4v4h-4z" fill="#09090b" />
      <path d="M3 6h3v8H3z" fill="#fff5ab" />
    </svg>
  );
}
export function Bug({ color = "#ff4257" }: { color?: string }) {
  return (
    <svg
      viewBox="0 0 22 20"
      width="22"
      fill={color}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path d="M2 0h3v3H2zm15 0h3v3h-3zM5 3h2v2h8V3h2v2h2v3h3v7h-3v-3h-2v4h-3v-2H8v2H5v-4H3v3H0V8h3V5h2zM3 16h3v3H3zm13 0h3v3h-3z" />
      <path fill="white" d="M5 7h5v5H5zm7 0h5v5h-5z" />
      <path fill="#09090b" d="M6 8h2v3H6zm7 0h2v3h-2z" />
    </svg>
  );
}

function Maze({ vertical }: { vertical: boolean }) {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = root.current!,
      lane = el.querySelector<HTMLElement>(".lane")!,
      player = el.querySelector<HTMLElement>(".player")!,
      badge = el.querySelector("output")!,
      score = el.querySelector("b")!;
    const points = el.querySelectorAll("button"),
      dots = el.querySelectorAll("i");
    const media = matchMedia("(min-width:1024px)");
    let state: "alive" | "dying" | "dead" | "reviving" = "alive",
      timer = 0,
      last = 0,
      prev = 0,
      length = 0;
    const axis = vertical ? "Y" : "X";
    function measure() {
      length = vertical ? lane.clientHeight : lane.clientWidth;
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - innerHeight,
      );
      points.forEach((btn, i) => {
        const pos =
          (document.getElementById(anchor(sections[i]))!.getBoundingClientRect()
            .top +
            scrollY) /
          max;
        btn.style[vertical ? "top" : "left"] = Math.min(pos, 0.9) * 100 + "%";
      });
    }
    function update(st: ScrollTrigger) {
      if (media.matches !== vertical) return;
      const p = st.progress,
        step = Math.floor(p * 50),
        speed = Math.abs(st.getVelocity());
      if (p !== prev)
        player.style.transform =
          "translate" +
          axis +
          "(" +
          p * length +
          "px) rotate(" +
          (vertical ? (p > prev ? 90 : -90) : p > prev ? 0 : 180) +
          "deg)";
      prev = p;
      el.style.setProperty("--chomp", Math.max(55, 240 - speed / 15) + "ms");
      dots.forEach(
        (dot, i) =>
          (dot.style.opacity = (i + 1) / (dots.length + 1) < p ? ".15" : "1"),
      );
      if (step !== last) {
        score.textContent = String(step * 10).padStart(5, "0");
        if (state === "alive") sfx("chomp");
        last = step;
      }
      if (p >= 0.965 && (state === "alive" || state === "reviving")) {
        clearTimeout(timer);
        state = "dying";
        badge.textContent = "GAME OVER";
        sfx("dead");
        timer = window.setTimeout(() => {
          state = "dead";
          el.dataset.state = state;
        }, 520);
      } else if (p <= 0.935 && (state === "dead" || state === "dying")) {
        clearTimeout(timer);
        state = "reviving";
        badge.textContent = "1UP! REVIVED";
        sfx("up");
        timer = window.setTimeout(() => {
          state = "alive";
          el.dataset.state = state;
          badge.textContent = "";
        }, 950);
      }
      el.dataset.state = state;
    }
    function refresh(st: ScrollTrigger) {
      measure();
      prev = st.progress - 0.01;
      update(st);
    }
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onRefresh: refresh,
      onUpdate: update,
    });
    refresh(st);
    return () => {
      clearTimeout(timer);
      st.kill();
    };
  }, [vertical]);
  return (
    <aside
      ref={root}
      className={"maze fixed z-40 " + (vertical ? "rail" : "dock")}
      aria-label="Section shortcuts"
    >
      <div className="lane">
        {Array.from({ length: vertical ? 32 : 18 }, (_, i) => (
          <i
            key={i}
            style={{
              [vertical ? "top" : "left"]:
                ((i + 1) * 100) / (vertical ? 33 : 19) + "%",
            }}
          />
        ))}
        {sections.map((name) => (
          <button onClick={() => go(name)} key={name} aria-label={name}>
            <span>{name}</span>
          </button>
        ))}
        <div className={"enemy " + (reduce.matches ? "" : "patrol")}>
          <Bug />
        </div>
        <div className="player">
          <Grabber />
        </div>
      </div>
      <div className="score">
        SCORE <b>00000</b>
      </div>
      <output />
    </aside>
  );
}
export const PacManDesktopRail = () => <Maze vertical />;
export const PacManMobileDock = () => <Maze vertical={false} />;

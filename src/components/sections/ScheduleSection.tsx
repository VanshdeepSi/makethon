import { useRef } from "react";
import gsap from "gsap";
import { useMotion } from "../../lib/scroll";
const milestones = [
  ["09:00", "Check-In & Swag"],
  ["10:00", "Opening Keynote"],
  ["11:00", "Hacking Begins"],
  ["17:00", "Mentor Round 1"],
  ["00:00", "Midnight Pizza & Arcade Mini-Event"],
  ["09:00", "Checkpoint Audit"],
  ["17:00", "Code Freeze"],
  ["18:00", "Grand Finale Pitching"],
  ["21:00", "Awards & Closing"],
];
const trace =
  "M20 0V50" +
  milestones
    .slice(1)
    .map(
      (_, i) =>
        "v24l" + (i % 2 ? -14 : 14) + " 14v24l" + (i % 2 ? 14 : -14) + " 14v24",
    )
    .join("") +
  "v50";

function Hourglass() {
  return (
    <svg
      className="hourglass"
      viewBox="0 0 32 38"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path d="M1 0h28v2h2v5h-4v6h-3v3h-3v3h-2v2h2v2h3v3h3v6h2v2h2v4H1v-8h3v-6h3v-3h3v-2h2v-2h-2v-2H7v-3H4V6H1Z" />
      <path fill="var(--blue)" d="M3 2h24v2H3zm0 30h24v2H3z" />
      <path
        fill="white"
        d="M6 6h18v5h-3v3h-3v2h-2v4h2v2h3v3h3v5H6v-5h3v-3h3v-2h2v-4h-2v-2H9v-3H6Z"
      />
      <path
        className="sand-top"
        fill="var(--gold)"
        d="M7 9h16v2h-3v2h-3v2h-4v-2h-3v-2H7Z"
      />
      <path className="sand-fall" fill="#ff9900" d="M14 16h2v9h-2Z" />
      <path
        className="sand-bottom"
        fill="var(--gold)"
        d="M7 29v-2h4v-2h3v-2h2v2h3v2h4v2Z"
      />
    </svg>
  );
}
export default function ScheduleSection() {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, () => {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top 90%",
          end: "top 5%",
          scrub: 0.16,
        },
      })
      .from(".hourglass", {
        rotation: -180,
        scale: 0.36,
        ease: "back.out(1.4)",
        duration: 0.45,
      })
      .to(
        ".sand-top",
        {
          scaleY: 0.1,
          transformOrigin: "bottom",
          ease: "none",
          duration: 0.62,
        },
        0.36,
      )
      .from(
        ".sand-bottom",
        {
          scaleY: 0.05,
          transformOrigin: "bottom",
          ease: "none",
          duration: 0.62,
        },
        0.36,
      )
      .to(
        ".sand-fall",
        { scaleY: 0, transformOrigin: "bottom", duration: 0.08 },
        0.92,
      );
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".circuit",
        start: "top 80%",
        end: "bottom 72%",
        scrub: 0.26,
      },
    });
    tl.from(".trace", {
      autoRound: false,
      strokeDashoffset: 1,
      duration: 9,
      ease: "none",
    }).fromTo(
      ".trace-pulse",
      { strokeDashoffset: 0.018 },
      { strokeDashoffset: -0.982, autoRound: false, duration: 9, ease: "none" },
      0,
    );
    const length = ref
      .current!.querySelector<SVGPathElement>(".trace")!
      .getTotalLength();
    milestones.forEach((_, i) => {
      const at = (9 * (50 + (i * (length - 100)) / 8)) / length;
      tl.from(
        ".pad-" + i,
        { scale: 0, duration: 0.18, ease: "back.out(2)" },
        at,
      ).from(".mile-" + i, { x: 16, opacity: 0.68, duration: 0.38 }, at + 0.04);
    });
  });
  return (
    <section ref={ref} id="schedule" data-surface="paper" className="paper">
      <div className="wrap">
        <Hourglass />
        <h2>36-hour schedule</h2>
        <p>Provisional timings in IST</p>
        <div className="circuit">
          <svg
            viewBox="0 0 40 900"
            preserveAspectRatio="none"
            fill="none"
            strokeWidth="4"
          >
            <path stroke="#c4cced" d={trace} />
            <path
              className="trace"
              pathLength="1"
              strokeDasharray="1"
              d={trace}
              stroke="var(--blue)"
            />
            <path
              d={trace}
              className="trace-pulse"
              stroke="var(--gold)"
              strokeWidth="8"
              pathLength="1"
              strokeDasharray=".018 1"
            />
          </svg>
          {milestones.map(([time, name], i) => (
            <div className="milestone" key={name}>
              <i className={"pad-" + i} />
              <div className={"mile-" + i}>
                {(i === 0 || i === 4) && (
                  <small>
                    {i === 0 ? "DAY 1　//　30 JAN" : "DAY 2　//　31 JAN"}
                  </small>
                )}
                <time>{time}</time>
                <h3>{name}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

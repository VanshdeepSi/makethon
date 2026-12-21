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
export default function ScheduleSection() {
  const ref = useRef<HTMLElement>(null);
  useMotion(ref, () => {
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
    });
    const length=ref.current!.querySelector<SVGPathElement>(".trace")!.getTotalLength()
    milestones.forEach((_, i) => {
      const at=9*(50+i*(length-100)/8)/length
      tl.from(".pad-" + i, { scale: 0, duration: .18,ease:"back.out(2)" }, at).from(
        ".mile-" + i,
        { x: 16, opacity: 0.68, duration: 0.38 },
        at+.04,
      );
    });
  });
  return (
    <section ref={ref} id="schedule" data-surface="paper" className="paper">
      <div className="wrap">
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
              stroke="#1644f5"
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

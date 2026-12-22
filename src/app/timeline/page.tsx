import type { Metadata } from "next";
import "./timeline.css";
import { event } from "@/config/event";
import { timeline } from "@/config/timeline";

export const metadata: Metadata = {
  title: "Timeline",
  description: `The ${event.name} schedule for ${event.dateLabel}: check-in, checkpoints, submission deadline and closing ceremony.`,
};

export default function Timeline() {
  return (
    <article className="game-room timeline-room">
      <div className="wrap">
        <header className="timeline-heading">
          <h1>Timeline</h1>
          <p>Four levels, from check-in to the closing ceremony.</p>
        </header>
        <ol className="level-map">
          {timeline.map((stage, i) => (
            <li key={stage.id} className={`level level-${stage.id}`}>
              <div className="level-sky" aria-hidden="true"><i /></div>
              <header>
                <p className="pixel-label">Level {i + 1} · {stage.day}</p>
                <h2>{stage.name}</h2>
              </header>
              <ol className="level-log">
                {stage.entries.map(entry => (
                  <li key={entry.time} className={entry.key ? "log-key" : undefined}>
                    <span className="log-time">{entry.time}</span>
                    <strong>{entry.title}</strong>
                    {entry.note && <small>{entry.note}</small>}
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ol>
        <p className="room-fine">Meals are at the designated mess; everything else is in the hack space. Timings can change before the event.</p>
      </div>
    </article>
  );
}

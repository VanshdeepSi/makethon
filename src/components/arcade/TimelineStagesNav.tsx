"use client";

import { timeline } from "@/config/timeline";
import { goToElement } from "@/lib/scroll";

export function TimelineStagesNav() {
  function jump(stageId: string) {
    const target = document.getElementById(`stage-${stageId}`);
    if (target) goToElement(target);
  }

  return (
    <ol className="level-map tl-stages-interactive">
      {timeline.map((stage, i) => (
        <li key={stage.id} className={`level level-${stage.id}`}>
          <button
            type="button"
            className="tl-stage-trigger"
            onClick={() => jump(stage.id)}
            aria-label={`Jump to Level ${i + 1}: ${stage.name}`}
          >
            <div className="level-sky" aria-hidden="true">
              <i />
            </div>
            <div className="tl-stage-head">
              <p className="pixel-label">
                Level {i + 1} · {stage.day}
              </p>
              <h2>{stage.name}</h2>
              <div className="tl-stage-meter" aria-hidden="true">
                <span style={{ width: `${(i + 1) * 25}%` }} />
              </div>
            </div>
            <ol className="level-log">
              {stage.entries.map((entry) => (
                <li key={entry.time} className={entry.key ? "log-key" : undefined}>
                  <span className="log-time">{entry.time}</span>
                  <strong>{entry.title}</strong>
                  {entry.note && <small>{entry.note}</small>}
                </li>
              ))}
            </ol>
            <span className="tl-stage-jump">Jump to rail ↓</span>
          </button>
        </li>
      ))}
    </ol>
  );
}

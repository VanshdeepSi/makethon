"use client";

import { useState } from "react";
import { busGuides, trainGuides, type TrainService } from "@/config/travel-services";
import type { Mode } from "@/config/reach";

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

function DayTrack({
  trains,
  activeIdx,
  onHover,
}: {
  trains: TrainService[];
  activeIdx: number | null;
  onHover: (idx: number | null) => void;
}) {
  const W = 1000;
  const row = 28;
  const top = 28;
  const H = top + trains.length * row + 8;
  const x = (min: number) => (min / 1440) * W;
  return (
    <svg
      className="tr-gantt"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Departure times across 24 hours"
    >
      {[0, 6, 12, 18, 24].map((h) => (
        <g key={h} className="tr-gantt-hour">
          <line x1={x(h * 60)} y1={top - 6} x2={x(h * 60)} y2={H} />
          <text
            x={x(h * 60)}
            y={16}
            textAnchor={h === 0 ? "start" : h === 24 ? "end" : "middle"}
          >
            {String(h % 24).padStart(2, "0")}:00
          </text>
        </g>
      ))}
      {trains.map((t, i) => {
        const dep = toMin(t.departure);
        let arr = toMin(t.arrival);
        if (arr <= dep) arr += 1440;
        const y = top + i * row + row / 2;
        const w = Math.max(x(arr - dep), 12);
        const hl = activeIdx === i;
        return (
          <g
            key={t.number + t.departure}
            className={`tr-gantt-run ${hl ? "is-hl" : ""}`}
            style={{ "--i": i } as React.CSSProperties}
            onPointerEnter={() => onHover(i)}
            onPointerLeave={() => onHover(null)}
          >
            <line x1={0} y1={y} x2={W} y2={y} className="tr-gantt-rail" />
            <rect
              x={x(dep)}
              y={y - 7}
              width={w}
              height={14}
              rx={2}
              className="tr-gantt-bar"
            />
            <circle cx={x(dep)} cy={y} r={5} className="tr-gantt-dot" />
          </g>
        );
      })}
    </svg>
  );
}

function stationCode(from: string) {
  return from.match(/\(([^)]+)\)/)?.[1] ?? from;
}

function TrainBoard({ trains }: { trains: TrainService[] }) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  return (
    <div className="tr-board">
      <DayTrack trains={trains} activeIdx={activeIdx} onHover={setActiveIdx} />
      <table className="tr-table">
        <caption className="sr-only">Direct trains to Patiala (PTA)</caption>
        <colgroup>
          <col style={{ width: "31%" }} />
          <col style={{ width: "13%" }} />
          <col style={{ width: "16%" }} />
          <col style={{ width: "13%" }} />
          <col style={{ width: "19%" }} />
          <col style={{ width: "8%" }} />
        </colgroup>
        <thead>
          <tr>
            <th scope="col">Train</th>
            <th scope="col">Dep</th>
            <th scope="col" aria-label="Journey duration" />
            <th scope="col">Arr</th>
            <th scope="col">Runs</th>
            <th scope="col">
              <span className="sr-only">Schedule</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {trains.map((t, i) => (
            <tr
              key={t.number + t.departure}
              className={activeIdx === i ? "is-hl" : undefined}
              style={{ "--i": i } as React.CSSProperties}
              onPointerEnter={() => setActiveIdx(i)}
              onPointerLeave={() => setActiveIdx(null)}
            >
              <th scope="row">
                <span className="tr-t-no">{t.number}</span>
                <span className="tr-t-name">{t.name}</span>
                <span className="tr-t-from">{t.from}</span>
              </th>
              <td className="tr-t-time">{t.departure}</td>
              <td className="tr-t-dur">
                <span className="tr-t-line" aria-hidden="true" />
                <span>{t.duration}</span>
              </td>
              <td className="tr-t-time">{t.arrival}</td>
              <td className={t.days === "Daily" ? "tr-t-days" : "tr-t-days is-limited"}>
                {t.days}
              </td>
              <td className="tr-t-link">
                <a
                  href={`https://www.ixigo.com/trains/${t.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Schedule for ${t.number} ${t.name} (opens in a new tab)`}
                >
                  ↗
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Dedicated zero-overflow mobile transit cards (< 768px) */}
      <ul className="tr-mobile-trains" aria-label="Direct trains to Patiala (PTA)">
        {trains.map((t) => {
          const code = stationCode(t.from);
          return (
            <li key={`m-${t.number}-${t.departure}`} className="tr-m-card">
              <a
                href={`https://www.ixigo.com/trains/${t.number}`}
                target="_blank"
                rel="noopener noreferrer"
                className="tr-m-link"
              >
                <div className="tr-m-top">
                  <div className="tr-m-title">
                    <span className="tr-t-no">{t.number}</span>
                    <span className="tr-t-name">{t.name}</span>
                  </div>
                  <span className="tr-m-dur">{t.duration}</span>
                </div>
                <div className="tr-m-bot">
                  <span className="tr-m-times">
                    <b>{t.departure}</b>
                    <small>{code}</small>
                    <span className="tr-m-arrow" aria-hidden="true">→</span>
                    <b>{t.arrival}</b>
                    <small>PTA</small>
                  </span>
                  <span className={t.days === "Daily" ? "tr-m-days" : "tr-m-days is-limited"}>
                    {t.days === "Every day except Wednesday" ? "Excl. Wed" : t.days}
                  </span>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function TravelServices({ originId, mode }: { originId: string; mode: Mode }) {
  const trains = mode === "train" ? trainGuides[originId] : undefined;
  const buses = mode === "bus" ? busGuides[originId] : undefined;
  if (!trains && !buses) return null;

  return (
    <section className="tr-services" aria-label="Services and booking links">
      <div className="tr-services-head">
        <h3>{trains ? "Direct trains to Patiala" : "Bus services"}</h3>
        <p>{(trains ?? buses)?.note}</p>
      </div>

      {trains && (
        <>
          {trains.services.length > 0 && <TrainBoard trains={trains.services} />}
          <p className="tr-services-fine">
            Times are for the train to Patiala station; allow extra time to reach campus. Fares and
            seats depend on your date and class.
          </p>
          <div className="tr-service-links">
            <a href={trains.source} target="_blank" rel="noopener noreferrer">
              {trains.services.length ? "Check dates on ixigo" : "Route alternatives on ixigo"} ↗
            </a>
            <a href="https://www.irctc.co.in/nget/train-search" target="_blank" rel="noopener noreferrer">
              Book on IRCTC ↗
            </a>
            <a href="https://enquiry.indianrail.gov.in/mntes/" target="_blank" rel="noopener noreferrer">
              Live status on NTES ↗
            </a>
          </div>
        </>
      )}

      {buses && (
        <>
          {buses.services.map((bus) => (
            <div key={bus.href} className="tr-bus-card">
              <p className="tr-bus-op">{bus.operator}</p>
              <p className="tr-bus-route">{bus.route}</p>
              <ol className="tr-bus-stops">
                <li>
                  <span>Board</span>
                  <p>{bus.boarding}</p>
                </li>
                <li>
                  <span>Get off</span>
                  <p>{bus.arrival}</p>
                </li>
              </ol>
              <p className="tr-services-fine">{bus.details}</p>
              <a className="tr-bus-cta" href={bus.href} target="_blank" rel="noopener noreferrer">
                Check departures with PRTC ↗
              </a>
            </div>
          ))}
          <div className="tr-service-links">
            <a href={buses.source} target="_blank" rel="noopener noreferrer">
              {buses.services.length ? "Official PRTC route source" : "PRTC booking and enquiries"} ↗
            </a>
          </div>
        </>
      )}
    </section>
  );
}

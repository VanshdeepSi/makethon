import { busGuides, trainGuides, type TrainService } from "@/config/travel-services";
import type { Mode } from "@/config/reach";

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

// Each train is a bar on a 24-hour track, from departure to arrival at Patiala.
// Bars for trains that cross midnight wrap past the right edge.
function DayTrack({ trains }: { trains: TrainService[] }) {
  const W = 1000;
  const row = 26;
  const top = 26;
  const H = top + trains.length * row + 8;
  const x = (min: number) => (min / 1440) * W;
  return (
    <svg className="board-track" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Departure times across the day">
      {[0, 6, 12, 18, 24].map((h) => (
        <g key={h} className="board-track-hour">
          <line x1={x(h * 60)} y1={top - 6} x2={x(h * 60)} y2={H} />
          <text x={x(h * 60)} y={14} textAnchor={h === 0 ? "start" : h === 24 ? "end" : "middle"}>
            {String(h % 24).padStart(2, "0")}:00
          </text>
        </g>
      ))}
      {trains.map((t, i) => {
        const dep = toMin(t.departure);
        let arr = toMin(t.arrival);
        if (arr <= dep) arr += 1440;
        const y = top + i * row + row / 2;
        const w = Math.max(x(arr - dep), 10);
        return (
          <g key={t.number + t.departure} className="board-track-run" style={{ "--i": i } as React.CSSProperties}>
            <line x1={0} y1={y} x2={W} y2={y} className="board-track-rail" />
            <rect x={x(dep)} y={y - 6} width={w} height={12} rx={6} className="board-track-bar" />
            <circle cx={x(dep)} cy={y} r={5} className="board-track-dot" />
          </g>
        );
      })}
    </svg>
  );
}

function TrainBoard({ trains }: { trains: TrainService[] }) {
  return (
    <div className="board">
      <DayTrack trains={trains} />
      <table className="board-table">
        <caption className="sr-only">Direct trains to Patiala (PTA)</caption>
        <colgroup>
          <col className="c-train" />
          <col className="c-time" />
          <col className="c-dur" />
          <col className="c-time" />
          <col className="c-days" />
          <col className="c-link" />
        </colgroup>
        <thead>
          <tr>
            <th scope="col">Train</th>
            <th scope="col">Departs</th>
            <th scope="col" aria-label="Journey" />
            <th scope="col">Arrives PTA</th>
            <th scope="col">Runs</th>
            <th scope="col">
              <span className="sr-only">Schedule</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {trains.map((t, i) => (
            <tr key={t.number + t.departure} style={{ "--i": i } as React.CSSProperties}>
              <th scope="row">
                <span className="board-no">{t.number}</span>
                <span className="board-name">{t.name}</span>
                <span className="board-from">{t.from}</span>
              </th>
              <td className="board-time">{t.departure}</td>
              <td className="board-dur">
                <span className="board-dur-line" aria-hidden="true" />
                <span>{t.duration}</span>
              </td>
              <td className="board-time">{t.arrival}</td>
              <td className={t.days === "Daily" ? "board-days" : "board-days board-days-limited"}>{t.days}</td>
              <td className="board-link">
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
    </div>
  );
}

export function TravelServices({ originId, mode }: { originId: string; mode: Mode }) {
  const trains = mode === "train" ? trainGuides[originId] : undefined;
  const buses = mode === "bus" ? busGuides[originId] : undefined;
  if (!trains && !buses) return null;

  return (
    <section className="travel-services" aria-label="Services and booking links">
      <div className="travel-services-head">
        <h3>{trains ? "Direct trains to Patiala" : "Bus services"}</h3>
        <p>{(trains ?? buses)?.note}</p>
      </div>

      {trains && (
        <>
          {trains.services.length > 0 && <TrainBoard trains={trains.services} />}
          <p className="travel-services-fine">
            Times are for the train to Patiala station; allow extra time to reach campus. Fares and
            seats depend on your date and class.
          </p>
          <div className="travel-service-links">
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
            <div key={bus.href} className="bus-card">
              <p className="bus-op">{bus.operator}</p>
              <p className="bus-route">{bus.route}</p>
              <ol className="bus-stops">
                <li>
                  <span className="bus-stop-label">Board</span>
                  <span>{bus.boarding}</span>
                </li>
                <li>
                  <span className="bus-stop-label">Get off</span>
                  <span>{bus.arrival}</span>
                </li>
              </ol>
              <p className="travel-services-fine">{bus.details}</p>
              <a className="btn btn-primary bus-book" href={bus.href} target="_blank" rel="noopener noreferrer">
                Check departures with PRTC ↗
              </a>
            </div>
          ))}
          <div className="travel-service-links">
            <a href={buses.source} target="_blank" rel="noopener noreferrer">
              {buses.services.length ? "Official PRTC route source" : "PRTC booking and enquiries"} ↗
            </a>
          </div>
        </>
      )}
    </section>
  );
}

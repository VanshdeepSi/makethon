import type { Metadata } from "next";
import { event } from "@/config/event";
import { RoutePlanner } from "@/components/RoutePlanner";
import { campus, origins, patialaPin } from "@/config/reach";

export const metadata: Metadata = {
  title: "How to reach",
  description: `Getting to ${event.institute}, ${event.city}, for ${event.name}: by train, road or air.`,
};

export default function Reach() {
  return (
    <>
      <section className="reach-hero" aria-labelledby="reach-title">
        <div className="wrap">
          <p className="eyebrow">Getting to {event.name}</p>
          <h1 id="reach-title" className="reach-title">
            Reach <span>Patiala</span>
          </h1>
          <p className="lede">
            {event.name} happens in person at {campus.name}, {event.city}, on {event.dateLabel}.
            Here is how to get here from wherever you are.
          </p>

          <div className="reach-top">
            {/* Schematic route map. Distances are by road to Patiala; not to scale. */}
            <figure className="reach-map">
              <svg viewBox="0 0 1000 560" role="img" aria-labelledby="reach-map-title">
                <title id="reach-map-title">
                  Routes to Patiala from New Delhi, Chandigarh, Ambala and Rajpura
                </title>
                {origins.filter((o) => !o.hideOnMap).map((pt, i) => (
                  <g key={pt.id} className="reach-route" style={{ "--i": i } as React.CSSProperties}>
                    <line x1={pt.x} y1={pt.y} x2={patialaPin.x} y2={patialaPin.y} />
                    <circle cx={pt.x} cy={pt.y} r="7" />
                    <text x={pt.x + 18} y={pt.y} className="reach-map-label">
                      <tspan className="reach-map-city" dy=".35em">
                        {pt.name}
                      </tspan>
                      <tspan className="reach-map-km" x={pt.x + 18} dy="1.25em">
                        {pt.km} km
                      </tspan>
                    </text>
                  </g>
                ))}
                <g className="reach-pin">
                  <circle cx={patialaPin.x} cy={patialaPin.y} r="34" className="reach-pin-ring" />
                  <circle cx={patialaPin.x} cy={patialaPin.y} r="13" className="reach-pin-dot" />
                  <text x={patialaPin.x} y={patialaPin.y + 52} textAnchor="middle" className="reach-map-label">
                    <tspan className="reach-map-here" dy=".9em">
                      PATIALA
                    </tspan>
                    <tspan className="reach-map-km" x={patialaPin.x} dy="1.4em">
                      Thapar campus
                    </tspan>
                  </text>
                </g>
              </svg>
              <figcaption>Road distances to Patiala. Map is a schematic, not to scale.</figcaption>
            </figure>

            <aside className="reach-card" aria-label="Campus address">
              <p className="reach-card-label">The venue</p>
              <p className="reach-card-name">
                <b>Thapar</b> Institute of Engineering and Technology
              </p>
              <p className="reach-card-addr">{campus.address}</p>
              <ul className="reach-stops">
                {campus.stops.map((s) => (
                  <li key={s.name}>
                    <span className="reach-stop-km">{s.km} km</span>
                    <span>
                      <b>{s.name}</b>
                      <br />
                      {s.last}
                    </span>
                  </li>
                ))}
              </ul>
              <a className="btn btn-primary reach-maps" href={campus.mapsUrl} target="_blank" rel="noopener noreferrer">
                Open in Google Maps
              </a>
            </aside>
          </div>

        </div>
      </section>

      <section className="section" aria-labelledby="plan-title">
        <div className="wrap">
          <header className="reach-plan-head">
            <h2 id="plan-title">Plan your trip</h2>
            <p>Pick your arrival city or airport, then compare onward travel options.</p>
          </header>
          <RoutePlanner />
        </div>
      </section>

      <section className="section reach-note">
        <div className="wrap">
          <p>
            Fares and times are approximate and change with season and time of day. Autos can cost
            more after midnight or when pre-booked. Questions about travel? Email{" "}
            <a href={`mailto:${event.email}`}>{event.email}</a>.
          </p>
        </div>
      </section>
    </>
  );
}

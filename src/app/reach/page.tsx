import type { Metadata } from "next";
import { event } from "@/config/event";
import { ReachMap } from "@/components/ReachMap";
import { RoutePlanner } from "@/components/RoutePlanner";
import { campus } from "@/config/reach";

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

          </p>

          <a className="trip-jump" href="#plan-title">Choose your arrival city ↓</a>
          <div className="reach-top">
            <ReachMap />

            <aside className="reach-card" aria-label="Campus address">
              <p className="reach-card-label">The venue</p>
              <p className="reach-card-name">
                <b>Thapar</b> Institute of Engineering and Technology
              </p>
              <p className="reach-card-addr">{campus.address}</p>
              <p className="reach-card-label reach-card-label-sub">Last stretch to campus</p>
              <ul className="reach-stops">
                {campus.stops.map((s) => (
                  <li key={s.name}>
                    <span className="reach-stop-km">
                      {s.km}
                      <small>km</small>
                    </span>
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

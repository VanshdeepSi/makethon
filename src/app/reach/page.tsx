import type { Metadata } from "next";
import { event } from "@/config/event";
import { ReachMap } from "@/components/ReachMap";
import { RoutePlanner } from "@/components/RoutePlanner";
import { MobileBackHome } from "@/components/arcade/MobileBackHome";
import { campus } from "@/config/reach";

export const metadata: Metadata = {
  title: "How to reach",
  description: `Getting to ${event.institute}, ${event.city}, for ${event.name}: by train, road or air.`,
};

export default function Reach() {
  return (
    <article className="game-room station-room reach-v2">
      <div className="wrap">
        <MobileBackHome />
        <header className="station-ticket tr-ticket-v2">
          <div className="ticket-face tr-ticket-face">
            <p className="pixel-label">Destination</p>
            <h1>Patiala</h1>
            <p className="tr-campus-name">{campus.name}</p>
            <time dateTime={event.startISO}>{event.dateLabel}</time>
          </div>
          <div className="station-platform tr-platform-v2" aria-hidden="true">
            <span className="tr-cloud c1" />
            <span className="tr-cloud c2" />
            <span className="tr-window w1" />
            <span className="tr-window w2" />
            <span className="tr-window w3" />
            <span className="tr-steam s1" />
            <span className="tr-steam s2" />
            <span className="tr-steam s3" />
            <span className="tr-track-pulse" />
          </div>
          <span className="tr-perf" aria-hidden="true" />
        </header>

        <section className="tr-planner-section" aria-labelledby="plan-title">
          <header className="tr-planner-head">
            <p className="prize-kicker">ROUTES // FARE &amp; TIME GUIDE</p>
            <h2 id="plan-title">Plan your trip</h2>
            <p>Choose your arrival city or airport to compare routes to campus.</p>
          </header>
          <RoutePlanner />
        </section>

        <section className="tr-last-section" aria-labelledby="last-stop-title">
          <div className="tr-last-info">
            <p className="prize-kicker">CAMPUS ARRIVAL</p>
            <h2 id="last-stop-title">Last stop: Thapar</h2>
            <p className="tr-address">{campus.address}</p>
            <ul className="tr-stops">
              {campus.stops.map((stop) => (
                <li key={stop.name} className="tr-stop-card">
                  <strong>{stop.km} km</strong>
                  <div>
                    <span>{stop.name}</span>
                    <small>{stop.last}</small>
                  </div>
                </li>
              ))}
            </ul>
            <a href={campus.mapsUrl} target="_blank" rel="noreferrer" className="tr-map-cta">
              Open in Google Maps ↗
            </a>
          </div>
          <ReachMap />
        </section>

        <p className="room-fine tr-fine">
          Fares and times are approximate and change with season and time of day. Autos can cost more after midnight or when pre-booked. Questions about travel? Email <a href={`mailto:${event.email}`}>{event.email}</a>.
        </p>
      </div>
    </article>
  );
}

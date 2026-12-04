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
    <article className="game-room station-room">
      <div className="wrap">
        <header className="station-ticket">
          <div className="ticket-face"><p className="pixel-label">Destination</p><h1>Patiala</h1>
            <p>{campus.name}</p><time>{event.dateLabel}</time></div>
          <div className="station-platform" aria-hidden="true" />
        </header>
        <section className="dispatch-board">
          <header><h2 id="plan-title">Plan your trip</h2><p>Choose your arrival city or airport to compare routes to campus.</p></header>
          <RoutePlanner />
        </section>
        <section className="last-mile">
          <div><h2>Last stop: Thapar</h2><p>{campus.address}</p>
            <ul>{campus.stops.map(stop => <li key={stop.name}><strong>{stop.km} km</strong><div>{stop.name}<small>{stop.last}</small></div></li>)}</ul>
            <a href={campus.mapsUrl} target="_blank" rel="noreferrer">Open in Google Maps ↗</a></div>
          <ReachMap />
        </section>
        <p className="room-fine">Fares and times are approximate and change with season and time of day. Autos can cost more after midnight or when pre-booked. Questions about travel? Email <a href={`mailto:${event.email}`}>{event.email}</a>.</p>
      </div>
    </article>
  );
}

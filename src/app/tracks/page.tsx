import type { Metadata } from "next";
import { TrackLibrary } from "@/components/TrackLibrary";
import { event } from "@/config/event";
import { tracks, tracksAreSample } from "@/config/tracks";

export const metadata: Metadata = {
  title: "Tracks",
  description: `The ${tracks.length} tracks at ${event.name}.`,
};

export default function Tracks() {
  return (
    <article className="game-room library-room">
      <div className="wrap">
        <header className="library-heading">
          <h1>Track library</h1>
          <p>Choose a cartridge to explore a theme and its build ideas.</p>
        </header>
        {tracksAreSample && <p>Sample tracks. The final list is announced on {event.releaseLabel}.</p>}
        <TrackLibrary />
      </div>
    </article>
  );
}

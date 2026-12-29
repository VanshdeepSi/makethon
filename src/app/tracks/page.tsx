import type { Metadata } from "next";
import { TrackLibrary } from "@/components/TrackLibrary";
import { MobileBackHome } from "@/components/arcade/MobileBackHome";
import { event } from "@/config/event";
import { mainTracks, mlhTracks, tracksAreSample } from "@/config/tracks";

export const metadata: Metadata = {
  title: "Tracks",
  description: `The ${mainTracks.length} tracks and ${mlhTracks.length} MLH challenges at ${event.name}.`,
};

export default function Tracks() {
  return (
    <article className="game-room library-room">
      <div className="wrap">
        <header className="library-heading">
          <MobileBackHome />
          <h1>Track library</h1>
          <p>Choose a cartridge to explore a track.</p>
        </header>
        {tracksAreSample && <p>Sample tracks. The final list is announced on {event.releaseLabel}.</p>}
        <TrackLibrary />
      </div>
    </article>
  );
}

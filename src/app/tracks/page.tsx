import type { Metadata } from "next";
import { InView } from "@/components/InView";
import { TrackIcon } from "@/components/PrizeParts";
import { event } from "@/config/event";
import { tracks, tracksAreSample } from "@/config/tracks";

export const metadata: Metadata = {
  title: "Tracks",
  description: `The ${tracks.length} tracks at ${event.name}: pick a theme and build anything inside it.`,
};

export default function Tracks() {
  return (
    <>
      <section className="tk-hero" aria-labelledby="tk-title">
        <div className="wrap">
          <div>
            <p className="eyebrow">{event.name}</p>
            <h1 id="tk-title" className="tk-title">
              Tracks
            </h1>
            <p className="lede">
              {tracks.length} themes to build around. Pick the one that fits your idea, or take it
              anywhere in Open Innovation.
            </p>
            {tracksAreSample && (
              <p className="pz-sample tk-sample">
                Sample tracks. The final list is announced on {event.releaseLabel}.
              </p>
            )}
          </div>
          <nav className="track-index" aria-label="Jump to a track">
            {tracks.map(track => (
              <a href={`#${track.id}`} key={track.id}>
                <TrackIcon track={track} />
                <span>{track.name}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="section tk-body" aria-label="All tracks">
        <div className="wrap">
          <ul className="tracks">
            {tracks.map((t, i) => (
              <li key={t.id} id={t.id} className="track" style={{ "--i": i } as React.CSSProperties}>
                <InView className="track-content print-reveal">
                  <span className="track-no">{String(i + 1).padStart(2, "0")}</span>
                  <TrackIcon track={t} />
                  <h2 className="track-name">{t.name}</h2>
                  <p>{t.blurb}</p>
                  <ul className="track-ideas" aria-label={`Ideas for ${t.name}`}>
                    {t.ideas.map((idea) => (
                      <li key={idea}>{idea}</li>
                    ))}
                  </ul>
                </InView>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

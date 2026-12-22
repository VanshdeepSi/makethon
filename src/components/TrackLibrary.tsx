"use client";

import Image from "next/image";
import { Fragment, useSyncExternalStore } from "react";
import { mlhTracks, tracks } from "@/config/tracks";

function subscribe(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

export function TrackLibrary() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash.slice(1), () => "");
  const selected = tracks.find(track => track.id === hash) ?? tracks[0];
  const slot = String(tracks.indexOf(selected) + 1).padStart(2, "0");
  return (
    <div className="track-console">
      <nav className="slot-bank" aria-label="Track cartridges">
        {tracks.map((track, index) => (
          <Fragment key={track.id}>
          {track === mlhTracks[0] && <p className="pixel-label slot-heading">MLH challenges</p>}
          <a href={`#${track.id}`} aria-current={track === selected ? "true" : undefined}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <Image alt="" width={32} height={32} src={`/pixel/${track.icon}.png`} unoptimized />
            {track.name}
          </a>
          </Fragment>
        ))}
      </nav>
      <section className="cart-reader" aria-live="polite" aria-atomic="true">
        <div className="cart-screen" key={selected.id}>
          <div className="game-cart" aria-hidden="true">
            <div className="cart-sticker">
              <Image src={`/pixel/${selected.icon}.png`} width={80} height={80} alt="" unoptimized />
              <span>MK IX / {slot}</span>
            </div>
          </div>
          <div className="cart-copy">
            <p className="pixel-label">Cartridge {slot} / {String(tracks.length).padStart(2,"0")}</p>
            <h2>{selected.name}</h2>
            {(selected.about ?? [selected.blurb]).map(text => <p key={text}>{text}</p>)}
            {selected.start && <a className="cart-start" href={selected.start.href} target="_blank" rel="noopener noreferrer">{selected.start.label} ↗</a>}
          </div>
        </div>
      </section>
    </div>
  );
}

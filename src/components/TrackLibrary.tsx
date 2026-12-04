"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { tracks } from "@/config/tracks";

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
          <a key={track.id} href={`#${track.id}`} aria-current={track === selected ? "true" : undefined}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <Image alt="" width={32} height={32} src={`/pixel/${track.icon}.png`} unoptimized />
            {track.name}
          </a>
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
            <p>{selected.blurb}</p>
          </div>
        </div>
        <div className="idea-tray"><h3>Build ideas</h3><ul>{selected.ideas.map(idea => <li key={idea}>{idea}</li>)}</ul></div>
      </section>
    </div>
  );
}

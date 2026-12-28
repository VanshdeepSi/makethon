"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { ArrowUpRight, FolderOpen } from "lucide-react";
import { event } from "@/config/event";
import { mainTracks, mlhTracks, tracks } from "@/config/tracks";
import { TrackArt, diskColors } from "./arcade/TrackArt";

type FilterKey = "all" | "official" | "mlh";

function subscribe(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}

export function TrackLibrary() {
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1),
    () => "",
  );
  const [filter, setFilter] = useState<FilterKey>("all");

  const visibleTracks =
    filter === "official"
      ? mainTracks
      : filter === "mlh"
        ? mlhTracks
        : tracks;

  const selected =
    visibleTracks.find((track) => track.id === hash) ??
    tracks.find((track) => track.id === hash && filter === "all") ??
    visibleTracks[0];
  const globalIdx = tracks.indexOf(selected);
  const slot = String(globalIdx + 1).padStart(2, "0");
  const isOfficial = !selected.partner;
  const accentPair = diskColors[Math.max(0, globalIdx % diskColors.length)];

  return (
    <div className="tl-os-frame">
      <div className="os-titlebar">
        <span>
          <FolderOpen size={15} style={{ display: "inline", marginRight: 8, verticalAlign: "text-bottom" }} />
          TRACK_LIBRARY.SYS
        </span>
        <div className="read-lights" key={selected.id} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      </div>

      <div className="tl-filter-bar" role="tablist" aria-label="Filter tracks">
        {(
          [
            ["all", `ALL [${tracks.length}]`],
            ["official", `OFFICIAL TRACKS [${mainTracks.length}]`],
            ["mlh", `MLH CHALLENGES [${mlhTracks.length}]`],
          ] as [FilterKey, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={filter === key}
            className={`tl-filter-pill ${filter === key ? "is-active" : ""}`}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="track-console tl-console-upgraded">
        <nav className="slot-bank" aria-label="Track cartridges">
          {visibleTracks.map((track) => {
            const idx = tracks.indexOf(track);
            return (
              <a
                key={track.id}
                href={`#${track.id}`}
                aria-current={track === selected ? "true" : undefined}
              >
                <span>{String(idx + 1).padStart(2, "0")}</span>
                <Image
                  alt=""
                  width={30}
                  height={30}
                  src={`/pixel/${track.icon}.png`}
                  unoptimized
                />
                {track.name}
              </a>
            );
          })}
        </nav>

        <section className="cart-reader" aria-live="polite" aria-atomic="true">
          <div
            className="cart-screen tl-cart-snap"
            key={selected.id}
            style={
              {
                "--accent": accentPair[0],
                "--trim": accentPair[1],
              } as React.CSSProperties
            }
          >
            <div className="game-cart tl-game-cart" aria-hidden="true">
              <div className="cart-sticker">
                {isOfficial ? (
                  <TrackArt index={globalIdx} />
                ) : (
                  <Image
                    src={`/pixel/${selected.icon}.png`}
                    width={76}
                    height={76}
                    alt=""
                    unoptimized
                  />
                )}
                <span>MK IX / {slot}</span>
              </div>
            </div>

            <div className="cart-copy">
              <p className="pixel-label">
                Cartridge {slot} / {String(tracks.length).padStart(2, "0")}
                {selected.partner ? ` · ${selected.partner} Challenge` : " · Official Track"}
              </p>
              <h2>{selected.name}</h2>
              {(selected.about ?? [selected.blurb]).map((text) => (
                <p key={text}>{text}</p>
              ))}
              <div className="tl-cta-row">
                <a
                  className="drive-switch"
                  href={event.devfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply on Devfolio <ArrowUpRight size={15} />
                </a>
                {selected.partner && (
                  <Link
                    href="/prizes#mlh"
                    className="tl-secondary-link"
                  >
                    View MLH Prize →
                  </Link>
                )}
                {selected.start && (
                  <a
                    className="tl-secondary-link"
                    href={selected.start.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {selected.start.label} ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

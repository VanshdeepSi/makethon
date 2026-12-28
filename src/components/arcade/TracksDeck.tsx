"use client";

// Ported verbatim from Makeathon prototype src/components/sections/TracksSection.tsx,
// populated strictly with official Makeathon 9.0 main tracks and MLH challenges.
import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, FolderOpen } from "lucide-react";
import gsap from "gsap";
import { useMotion } from "@/lib/scroll";
import { event } from "@/config/event";
import { mainTracks, mlhTracks, tracksAreSample } from "@/config/tracks";
import { Disk, TrackArt, diskColors, trackMeta } from "./TrackArt";

function colors(index: number) {
  const [accent, trim] = diskColors[index] ?? diskColors[0];
  return { "--accent": accent, "--trim": trim } as CSSProperties;
}

export function TracksDeck() {
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const track = mainTracks[index];
  const meta = trackMeta[index];
  const swipe = useRef<{ x: number; y: number } | null>(null);

  useMotion(ref, () => {
    const scope = ref.current!;
    gsap
      .timeline({
        scrollTrigger: {
          trigger: scope,
          start: "top 86%",
          end: "top 20%",
          scrub: 0.19,
        },
      })
      .from(scope.querySelector(".drive"), {
        y: 80,
        scale: 0.9,
        opacity: 0,
        duration: 0.5,
        ease: "power2.out",
      })
      .from(
        scope.querySelectorAll(".drive-tab"),
        {
          yPercent: 115,
          xPercent: (i) => (2.5 - i) * 62,
          rotation: (i) => (2.5 - i) * 18,
          ease: "back.out(1.55)",
          stagger: 0.064,
          duration: 0.52,
        },
        0.05,
      )
      .from(
        scope.querySelector(".crt-art"),
        { scaleY: 0.015, duration: 0.24, ease: "power2.out" },
        0.34,
      )
      .from(scope.querySelector(".track-copy"), { x: 32, opacity: 0, duration: 0.27 }, 0.48);
  });

  function select(n: number, focus = false) {
    const next = (n + mainTracks.length) % mainTracks.length;
    setIndex(next);
    if (focus) {
      ref.current!
        .querySelectorAll<HTMLButtonElement>('[role="tab"]')
        [next]?.focus({ preventScroll: true });
    }
  }

  function navigate(e: KeyboardEvent) {
    const next = {
      ArrowLeft: index - 1,
      ArrowRight: index + 1,
      Home: 0,
      End: mainTracks.length - 1,
    }[e.key];
    if (next !== undefined) {
      e.preventDefault();
      select(next, true);
    }
  }

  return (
    <section
      ref={ref}
      id="tracks"
      className="disk-shelf tracks-deck-section"
      aria-labelledby="tracks-title"
    >
      <div className="wrap">
        <div className="track-heading">
          <div>
            <h2 id="tracks-title">Choose a track</h2>
            {tracksAreSample && (
              <p className="track-note">Sample tracks. Final list on {event.releaseLabel}.</p>
            )}
          </div>
          <div className="drive-controls-group">
            <Link href="/tracks" className="open-library-link">
              Open track library →
            </Link>
            <div className="drive-controls">
              <button
                type="button"
                aria-label="Previous track"
                onClick={() => select(index - 1)}
              >
                <ArrowLeft size={18} />
              </button>
              <span>
                0{index + 1} / 0{mainTracks.length}
              </span>
              <button
                type="button"
                aria-label="Next track"
                onClick={() => select(index + 1)}
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div
          className="disk-deck"
          role="tablist"
          aria-label="Hackathon tracks"
          onKeyDown={navigate}
        >
          {mainTracks.map((item, i) => (
            <button
              type="button"
              key={item.id}
              className="drive-tab"
              role="tab"
              id={"disk-" + i}
              aria-label={item.name}
              tabIndex={i === index ? 0 : -1}
              aria-controls="track-detail"
              aria-selected={i === index}
              onClick={() => select(i)}
              style={colors(i)}
            >
              <Disk tag={trackMeta[i].tag} />
            </button>
          ))}
        </div>

        <div className="drive" style={colors(index)}>
          <div className="titlebar">
            <span>
              <FolderOpen size={17} /> TRACKS&#92;{meta.exe}
            </span>
            <div className="read-lights" key={index} aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
          </div>

          <div
            id="track-detail"
            role="tabpanel"
            aria-labelledby={"disk-" + index}
            tabIndex={0}
            onPointerDown={(e) => {
              if (
                e.pointerType === "mouse" ||
                (e.target as HTMLElement).closest("a, button")
              )
                return;
              swipe.current = { x: e.clientX, y: e.clientY };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerCancel={() => {
              swipe.current = null;
            }}
            onPointerUp={(e) => {
              if (!swipe.current) return;
              const dx = e.clientX - swipe.current.x,
                dy = e.clientY - swipe.current.y;
              if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.35)
                select(index + (dx < 0 ? 1 : -1));
              swipe.current = null;
            }}
          >
            <div className="crt-art" aria-hidden="true">
              <div className="crt-scene" key={index}>
                <div className="crt-floor" />
                <i />
                <i />
                <i />
                <i />
                <TrackArt index={index} />
                <div className="scan" />
              </div>
            </div>

            <div className="track-copy" aria-live="polite" aria-atomic="true">
              <div className="track-pages">
                {mainTracks.map((item, i) => (
                  <article aria-hidden={i !== index} key={item.id}>
                    <small>TRACK 0{i + 1} / 0{mainTracks.length} · OFFICIAL</small>
                    <h3>{item.name}</h3>
                    <p>{item.blurb}</p>
                    <p className="track-hint">
                      Open this track in the library for full details, or apply with your team on Devfolio.
                    </p>
                  </article>
                ))}
              </div>
              <div className="track-cta">
                <Link
                  href={`/tracks#${track.id}`}
                  className="track-lib-btn"
                >
                  Open in library →
                </Link>
                <a
                  className="drive-switch"
                  href={event.devfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply on Devfolio <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mlh-shelf">
          <header className="mlh-shelf-head">
            <h3 className="disk-subhead">MLH challenges</h3>
            <span className="mlh-shelf-tag">5 Partner tracks · 2027 Season</span>
          </header>
          <ul className="mlh-cart-row">
            {mlhTracks.map((item, i) => (
              <li key={item.id}>
                <Link
                  href={`/tracks#${item.id}`}
                  className="mlh-cart"
                >
                  <span className="mlh-cart-top" aria-hidden="true">
                    <span>{String(mainTracks.length + i + 1).padStart(2, "0")}</span>
                    <i />
                  </span>
                  <div className="mlh-cart-face">
                    <Image
                      src={`/pixel/${item.icon}.png`}
                      alt=""
                      width={38}
                      height={38}
                      unoptimized
                    />
                    <strong>{item.name}</strong>
                  </div>
                  <span className="mlh-cart-desc">{item.blurb}</span>
                  <span className="mlh-cart-foot">Load cartridge →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

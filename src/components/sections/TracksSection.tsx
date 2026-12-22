import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, FolderOpen } from "lucide-react";
import gsap from "gsap";
import { useMotion } from "../../lib/scroll";
import { tracks } from "../../lib/event";
import { sfx } from "../../lib/audio";
import { Disk, TrackArt, diskColors } from "./TrackArt";
import "./tracks.css";

function colors(index: number) {
  const [accent, trim] = diskColors[index];
  return { "--accent": accent, "--trim": trim } as CSSProperties;
}

export default function TracksSection({
  register,
}: {
  register: (track: string) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const track = tracks[index];
  const swipe = useRef<{ x: number; y: number } | null>(null);

  useMotion(ref, () => {
    gsap
      .timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: "top 86%",
          end: "top 12%",
          scrub: 0.19,
        },
      })
      .from(".drive", {
        y: 85,
        scale: 0.88,
        opacity: 0,
        duration: 0.52,
        ease: "power2.out",
      })
      .from(
        ".drive-tab",
        {
          yPercent: 120,
          xPercent: (i) => (2.5 - i) * 72,
          rotation: (i) => (2.5 - i) * 21,
          ease: "back.out(1.55)",
          stagger: 0.068,
          duration: 0.55,
        },
        0.06,
      )
      .from(
        ".crt-art",
        { scaleY: 0.015, duration: 0.24, ease: "power2.out" },
        0.37,
      )
      .from(".track-copy", { x: 38, opacity: 0, duration: 0.27 }, 0.52);
  });

  function select(n: number, focus = false) {
    const next = (n + tracks.length) % tracks.length;
    if (next !== index) sfx("load");
    setIndex(next);
    if (focus)
      ref
        .current!.querySelectorAll<HTMLButtonElement>('[role="tab"]')
        [next].focus({ preventScroll: true });
  }
  function navigate(e: KeyboardEvent) {
    const next = {
      ArrowLeft: index - 1,
      ArrowRight: index + 1,
      Home: 0,
      End: tracks.length - 1,
    }[e.key];
    if (next !== undefined) {
      e.preventDefault();
      select(next, true);
    }
  }

  return (
    <section ref={ref} id="tracks" className="blueprint" data-surface="blue">
      <div className="wrap">
        <div className="track-heading">
          <h2>Choose your track</h2>
          <div className="drive-controls">
            <button
              aria-label="Previous track"
              onClick={() => select(index - 1)}
            >
              <ArrowLeft />
            </button>
            <span>
              0{index + 1} / 0{tracks.length}
            </span>
            <button aria-label="Next track" onClick={() => select(index + 1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
        <div
          className="disk-deck"
          role="tablist"
          aria-label="Hackathon tracks"
          onKeyDown={navigate}
        >
          {tracks.map((item, i) => (
            <button
              key={item.tag}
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
              <Disk tag={item.tag} />
            </button>
          ))}
        </div>
        <div className="drive" style={colors(index)}>
          <div className="titlebar">
            <span>
              <FolderOpen size={19} /> TRACKS&#92;{track.tag}.EXE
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
                (e.target as HTMLElement).closest("button")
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
                {tracks.map((item, i) => (
                  <article aria-hidden={i !== index} key={item.tag}>
                    <h3>{item.name}</h3>
                    <p>{item.scope}</p>
                    <small>JUDGING FOCUS</small>
                    <p>{item.focus}</p>
                  </article>
                ))}
              </div>
              <div className="track-cta">
                <div>
                  <small>PROVISIONAL BOUNTY</small>
                  <strong>₹25,000</strong>
                </div>
                <button className="switch" onClick={() => register(track.name)}>
                  REGISTER <ArrowUpRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

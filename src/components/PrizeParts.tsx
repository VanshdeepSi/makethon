import Image from "next/image";
import { prizeGroups, prizePool, usd, type PodiumPrize, type PrizeGroup } from "@/config/prizes";
import type { Track } from "@/config/tracks";

/** "$12,500" with each digit rolling into place. Must sit inside an InView. */
export function Odometer({ value, className = "" }: { value: number; className?: string }) {
  const text = usd(value);
  let k = 0;
  return (
    <span className={`odo ${className}`}>
      <span className="sr-only">{text}</span>
      <span className="odo-chars" aria-hidden="true">
        {text.split("").map((ch, i) => {
          if (!/\d/.test(ch)) {
            return (
              <span key={i} className="odo-sep">
                {ch}
              </span>
            );
          }
          const d = Number(ch);
          const order = k++;
          return (
            <span key={i} className="odo-digit">
              {/* Two runs of 0–9, so every digit rolls through at least ten numbers. */}
              <span className="odo-strip" style={{ "--d": d, "--k": order } as React.CSSProperties}>
                {"01234567890123456789".split("").map((n, j) => (
                  <span key={j}>{n}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}

const BAR_TONES = ["var(--blue)", "var(--cyan)", "var(--ink)"];

/** How the pool splits between the organizer and partners. Must sit inside an InView. */
export function PoolSplit({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "pool-split pool-split-compact" : "pool-split"}>
      <div className="split-bar" role="img" aria-label="Prize pool split by organizer and partners">
        {prizeGroups.map((g, i) => (
          <span
            key={g.id}
            className="split-seg"
            style={{ "--w": g.upTo / prizePool, "--c": BAR_TONES[i % BAR_TONES.length], "--i": i } as React.CSSProperties}
          />
        ))}
      </div>
      <ul className="split-legend">
        {prizeGroups.map((g, i) => (
          <li key={g.id}>
            <span className="split-swatch" style={{ background: BAR_TONES[i % BAR_TONES.length] }} />
            <span className="split-name">{g.name}</span>
            <span className="split-amt">{usd(g.upTo)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const PLACE = { 1: "1st", 2: "2nd", 3: "3rd" } as const;

/** Second, first and third, with bar heights from each prize's value. */
export function Podium({ items, label }: { items: PodiumPrize[]; label: string }) {
  const max = Math.max(...items.map((p) => p.value));
  const order = [2, 1, 3].map((n) => items.find((p) => p.place === n)).filter(Boolean) as PodiumPrize[];
  return (
    <ol className="podium" aria-label={label}>
      {order.map((p) => (
        <li
          key={p.place}
          className={`podium-step podium-${p.place}`}
          style={{ "--h": 0.38 + 0.62 * (p.value / max) } as React.CSSProperties}
        >
          <span className={p.display.startsWith("$") ? "podium-amt" : "podium-amt podium-amt-text"}>{p.display}</span>
          <span className="podium-bar">
            <span className="podium-place">{PLACE[p.place]}</span>
          </span>
          <span className="podium-title">{p.title}</span>
        </li>
      ))}
    </ol>
  );
}

export function GroupMark({ group, size = 44 }: { group: PrizeGroup; size?: number }) {
  return group.logo ? (
    <Image src={group.logo} alt="" width={size} height={Math.round(size * 0.87)} className="group-logo" />
  ) : (
    <span className="group-mono" style={{ width: size, height: size }} aria-hidden="true">
      {group.monogram}
    </span>
  );
}

export function TrackIcon({ track, className = "" }: { track: Track; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`track-icon ${className}`}>
      <path d={track.icon} pathLength={1} />
    </svg>
  );
}

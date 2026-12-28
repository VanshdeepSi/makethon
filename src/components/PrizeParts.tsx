import Image from "next/image";
import { type PrizeGroup } from "@/config/prizes";
import type { Track } from "@/config/tracks";

export function GroupMark({ group, size = 44 }: { group: PrizeGroup; size?: number }) {
  return group.logo ? (
    <Image src={group.logo} alt="" width={size} height={Math.round(size * 0.87)} style={{ height: "auto" }} className="group-logo" />
  ) : (
    <span className="group-mono" style={{ width: size, height: size }} aria-hidden="true">
      {group.monogram}
    </span>
  );
}

export function TrackIcon({ track, className = "" }: { track: Track; className?: string }) {
  return (
    <Image src={`/pixel/${track.icon}.png`} width={48} height={48} alt="" className={`track-icon ${className}`} unoptimized />
  );
}

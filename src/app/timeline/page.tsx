import type { Metadata } from "next";
import "./timeline.css";
import { event } from "@/config/event";
import { WindingTimeline } from "@/components/arcade/WindingTimeline";
import { TimelineStagesNav } from "@/components/arcade/TimelineStagesNav";
import { MobileBackHome } from "@/components/arcade/MobileBackHome";

export const metadata: Metadata = {
  title: "Timeline",
  description: `The ${event.name} schedule for ${event.dateLabel}: check-in, checkpoints, submission deadline and closing ceremony.`,
};

export default function Timeline() {
  return (
    <article className="game-room timeline-room">
      <div className="wrap">
        <header className="timeline-heading">
          <MobileBackHome />
          <p className="pixel-label vault-kicker">24-hour run · 30–31 Jan 2027</p>
          <h1>Timeline</h1>
          <p>Four levels, from check-in to the closing ceremony. Click any level to jump straight to it.</p>
        </header>

        <TimelineStagesNav />

        <p className="room-fine">
          Meals are at the designated mess; everything else is in the hack space. Timings can change before the event.
        </p>
      </div>
      <WindingTimeline />
    </article>
  );
}

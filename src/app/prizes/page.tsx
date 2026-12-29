import type { Metadata } from "next";
import { TrophyCanvas } from "@/components/arcade/TrophyCanvas";
import { PrizesInteractive } from "@/components/arcade/PrizesInteractive";
import { MobileBackHome } from "@/components/arcade/MobileBackHome";
import { event } from "@/config/event";
import { cashPool } from "@/config/prizes";

export const metadata: Metadata = {
  title: "Prizes",
  description: `${cashPool} in cash prizes at ${event.name}, plus partner credits, VIP memberships and MLH prizes.`,
};

export default function Prizes() {
  return (
    <article className="game-room vault-room">
      <div className="wrap">
        <MobileBackHome />
        <header className="vault-marquee vault-marquee-3d">
          <div>
            <p className="pixel-label vault-kicker">Prize pool · Official breakdown</p>
            <h1>Prize vault</h1>
            <strong className="vault-total rupee-num">{cashPool}</strong>
            <p>in cash, plus partner credits, memberships and MLH prizes</p>
          </div>
          <div className="vault-trophy-box">
            <TrophyCanvas className="vault-trophy" />
            <small>Interactive 3D trophy · Drag to spin</small>
          </div>
        </header>

        <PrizesInteractive />

        <p className="room-fine">Prizes can change before the event.</p>
      </div>
    </article>
  );
}

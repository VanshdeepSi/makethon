import type { Metadata } from "next";
import Image from "next/image";
import { GroupMark } from "@/components/PrizeParts";
import { event } from "@/config/event";
import { groupAmount, prizeGroups, prizePool, usd } from "@/config/prizes";

export const metadata: Metadata = {
  title: "Prizes",
  description: `${usd(prizePool)} in prizes at ${event.name}, from the organizers and partners.`,
};

export default function Prizes() {
  return (
    <article className="game-room vault-room">
      <div className="wrap">
        <header className="vault-marquee">
          <div><h1>Prize vault</h1><strong className="vault-total">{usd(prizePool)}</strong>
            <p>in cash, credits and memberships</p></div>
          <Image src="/pixel/rooms/vault.png" alt="" width={280} height={148} unoptimized />
        </header>
        <nav className="award-index" aria-label="Prize breakdown">
          {prizeGroups.map(group => <a key={group.id} href={`#${group.id}`}><span>{group.payout}</span>{groupAmount(group)} ↓</a>)}
        </nav>
        <div className="award-floor">
          {prizeGroups.map(group => (
            <section className="award-case" key={group.id} id={group.id}>
              <header>
                <GroupMark group={group} size={50} />
                <div><p className="pixel-label">{group.role} · {group.payout}</p><h2>{group.name}</h2></div>
              </header>
              <p>{group.tagline}</p>
              {group.about && <p>{group.about}</p>}
              {group.podium && <ol className={group.role === "Organizer" ? "medal-stage" : "prize-ledger"}>
                {group.podium.map(p => <li key={p.place}>
                  {group.role === "Organizer" && <Image alt="" src="/pixel/trophy.png" width={60} height={60} unoptimized />}
                  <span>{p.title}</span><strong>{p.display}</strong>
                </li>)}</ol>}
              {group.awards && <ul className="prize-ledger">{group.awards.map(a => <li key={a.title}>
                <span>{a.title}{a.open && " · Open to all"}</span><strong>{a.amount !== undefined && usd(a.amount)}</strong>{a.reward}
              </li>)}</ul>}
              {group.note && <p className="case-note">{group.note}</p>}
            </section>
          ))}
        </div>
        <p className="room-fine">Organizer cash prizes are approximate rupee equivalents at ₹92.10 per US dollar (16 December 2026). The total pool and partner values are in US dollars, as listed on <a href={`${event.devfolioUrl.replace(/\/overview$/, "")}/prizes`}>Devfolio</a>. Partner prizes may be in credits or memberships. Prizes can change before the event.</p>
      </div>
    </article>
  );
}

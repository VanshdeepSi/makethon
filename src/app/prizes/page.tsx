import type { Metadata } from "next";
import Image from "next/image";
import { GroupMark } from "@/components/PrizeParts";
import { event } from "@/config/event";
import { cashPool, prizeGroups } from "@/config/prizes";

export const metadata: Metadata = {
  title: "Prizes",
  description: `${cashPool} in cash prizes at ${event.name}, plus partner credits, VIP memberships and MLH prizes.`,
};

export default function Prizes() {
  return (
    <article className="game-room vault-room">
      <div className="wrap">
        <header className="vault-marquee">
          <div><h1>Prize vault</h1><strong className="vault-total">{cashPool}</strong>
            <p>in cash, plus partner credits, memberships and MLH prizes</p></div>
          <Image src="/pixel/rooms/vault.png" alt="" width={280} height={148} unoptimized />
        </header>
        <nav className="award-index" aria-label="Prize breakdown">
          {prizeGroups.map(group => <a key={group.id} href={`#${group.id}`}><span>{group.payout}</span>{group.payout === "Cash" ? cashPool : group.name} ↓</a>)}
        </nav>
        <div className="award-floor">
          {prizeGroups.map(group => (
            <section className="award-case" key={group.id} id={group.id}>
              <header>
                {group.logo && group.logoIsName
                  ? <h2><Image src={group.logo} alt={group.name} width={120} height={50} /></h2>
                  : <>
                    <GroupMark group={group} size={50} />
                    <div><p className="pixel-label">{group.role} · {group.payout}</p><h2>{group.name}</h2></div>
                  </>}
              </header>
              <p>{group.tagline}</p>
              {group.about && <p>{group.about}</p>}
              {group.podium && <ol className={group.role === "Organizer" ? "medal-stage" : "prize-ledger"}>
                {group.podium.map(p => <li key={p.place}>
                  {group.role === "Organizer" && <Image alt="" src="/pixel/trophy.png" width={60} height={60} unoptimized />}
                  <span>{p.title}</span><strong>{p.display}</strong>
                </li>)}</ol>}
              {group.awards && <ul className="prize-ledger">{group.awards.map(a => <li key={a.title}>
                <span>{a.title}{a.open && " · Open to all"}</span><strong>{a.reward}</strong>
              </li>)}</ul>}
              {group.note && <p className="case-note">{group.note}</p>}
            </section>
          ))}
        </div>
        <p className="room-fine">Prizes can change before the event.</p>
      </div>
    </article>
  );
}

import type { Metadata } from "next";
import { InView } from "@/components/InView";
import { PrizeNav } from "@/components/PrizeNav";
import { GroupMark, Odometer, Podium, PoolSplit } from "@/components/PrizeParts";
import { event } from "@/config/event";
import { cashPrize, prizeGroups, prizePool, usd } from "@/config/prizes";

export const metadata: Metadata = {
  title: "Prizes",
  description: `${usd(prizePool)} in prizes at ${event.name}, from the organizers and partners.`,
};

const navItems = prizeGroups.map((g) => ({ id: g.id, label: g.name, sub: `Up to ${usd(g.upTo)}` }));

export default function Prizes() {
  return (
    <>
      <section className="pz-hero" aria-labelledby="pz-title">
        <div className="wrap pz-hero-grid">
          <div>
            <p className="eyebrow">{event.name}</p>
            <h1 id="pz-title" className="pz-title">
              Prizes
            </h1>
            <p className="lede">
              {usd(prizePool)} across the organizer and partner prizes, including{" "}
              <b className="pz-cash">{usd(cashPrize)} in cash</b>. The open prizes are for every team,
              whatever you build.
            </p>
          </div>
          <InView className="pz-pool">
            <p className="pz-pool-label">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="pz-cup">
                <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4" />
              </svg>
              Prize pool
            </p>
            <Odometer value={prizePool} className="pz-pool-num" />
            <PoolSplit />
          </InView>
        </div>
      </section>

      <div className="wrap pz-body">
        <aside className="pz-side">
          <PrizeNav items={navItems} />
        </aside>

        <div className="pz-main">
          {prizeGroups.map((g) => (
            <section key={g.id} id={g.id} className="pz-sec" aria-labelledby={`${g.id}-title`}>
              <header className="group-head">
                <GroupMark group={g} />
                <div className="group-id">
                  <p className="group-role">
                    {g.role} · <span className={g.payout === "Cash" ? "payout-cash" : undefined}>{g.payout}</span>
                  </p>
                  <h2 id={`${g.id}-title`}>{g.name}</h2>
                  {g.tagline && <p className="group-tagline">{g.tagline}</p>}
                </div>
                <p className="group-total">
                  <span>Up to</span>
                  {usd(g.upTo)}
                </p>
              </header>

              <div className="group-body">
                <div className="group-left">
                  {g.about && <p className="group-about">{g.about}</p>}
                  {g.podium && (
                    <InView className="group-podium">
                      <Podium items={g.podium} label={`${g.name} prizes for the top three teams`} />
                    </InView>
                  )}
                </div>
                <div className="group-right">
                  {g.awards && (
                    <ul className="awards">
                      {g.awards.map((a) => (
                        <li key={a.title} className="award">
                          <svg viewBox="0 0 24 24" aria-hidden="true" className="award-icon">
                            <circle cx="12" cy="9" r="6" />
                            <path d="M8.5 14 7 22l5-3 5 3-1.5-8" />
                          </svg>
                          <span className="award-title">
                            {a.title}
                            {a.open && <span className="award-open">Open to all</span>}
                          </span>
                          <span className="award-amt">
                            {a.amount !== undefined && usd(a.amount)}
                            {a.reward && <small>{a.reward}</small>}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {g.note && <p className="group-note">{g.note}</p>}
                </div>
              </div>
            </section>
          ))}

          <p className="pz-fine">
            Amounts are in US dollars, as listed on{" "}
            <a href={`${event.devfolioUrl.replace(/\/overview$/, "")}/prizes`} target="_blank" rel="noopener noreferrer">
              Devfolio
            </a>
            . Partner prizes may be in credits or memberships, and prizes can change before the event.
          </p>
        </div>
      </div>
    </>
  );
}

"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useMotion } from "@/lib/scroll";
import { cashPool, prizeGroups, type PrizeGroup } from "@/config/prizes";
import { GroupMark } from "@/components/PrizeParts";
import { TrophyCanvas } from "./TrophyCanvas";

function groupHeadline(g: PrizeGroup) {
  const top = g.podium?.find((p) => p.place === 1);
  if (top) return `${top.title}: ${top.display}`;
  const award = g.awards?.[0];
  return award ? `${award.title}: ${award.reward}` : g.tagline ?? "";
}

export function HomePrizesSection() {
  const ref = useRef<HTMLElement>(null);
  const organizer = prizeGroups[0];
  const partnerGroups = prizeGroups.slice(1);
  // Display order: 2nd, 1st, 3rd (classic podium silhouette)
  const podiumOrder = [
    organizer.podium?.find((p) => p.place === 2),
    organizer.podium?.find((p) => p.place === 1),
    organizer.podium?.find((p) => p.place === 3),
  ].filter(Boolean) as NonNullable<PrizeGroup["podium"]>;

  useMotion(ref, () => {
    gsap.from(ref.current!.querySelectorAll(".mk-podium > div"), {
      scaleY: 0.02,
      transformOrigin: "bottom",
      stagger: 0.14,
      scrollTrigger: {
        trigger: ref.current!.querySelector(".mk-podium"),
        start: "top 88%",
        end: "center 60%",
        scrub: true,
      },
    });
  });

  return (
    <section
      id="prizes"
      className="prize-vault-band"
      aria-labelledby="prizes-title"
      ref={ref}
    >
      <div className="wrap">
        <div className="prize-header-row">
          <div>
            <p className="prize-kicker">PRIZE POOL // OFFICIAL BREAKDOWN</p>
            <h2 id="prizes-title">
              <span className="rupee-num">{cashPool}</span> in prizes
            </h2>
            <p className="prize-sub">
              In cash, plus partner credits, memberships and MLH prizes.
            </p>
          </div>
          <Link
            href="/prizes"
            className="prize-all-link"
          >
            See all prizes →
          </Link>
        </div>

        <div className="prize-layout">
          <div className="trophy-stage">
            <TrophyCanvas />
            <small>Drag to rotate</small>
          </div>

          <div className="mk-podium" aria-label="Organizer cash podium">
            {podiumOrder.map((entry) => (
              <div
                key={entry.place}
                className={`mk-step mk-place-${entry.place}`}
              >
                <b className="rupee-num">{entry.display}</b>
                <span className="mk-rank">
                  {entry.place === 1 ? "1ST" : entry.place === 2 ? "2ND" : "3RD"}
                </span>
                <small>{entry.title}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="special-bounties">
          {organizer.awards?.map((award) => (
            <div key={award.title} className="bounty-row">
              <span>{award.title}</span>
              <strong className="rupee-num">{award.reward}</strong>
            </div>
          ))}
        </div>

        <div className="partner-prize-list">
          <h3>Partner rewards</h3>
          <ul>
            {partnerGroups.map((group) => (
              <li key={group.id}>
                <Link
                  href={`/prizes#${group.id}`}
                >
                  <GroupMark group={group} size={40} />
                  <span>
                    <strong>{group.name}</strong>
                    <small>{groupHeadline(group)}</small>
                  </span>
                  <strong className="partner-payout">{group.payout}</strong>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cashPool, prizeGroups } from "@/config/prizes";
import { GroupMark } from "@/components/PrizeParts";

// Crisp pixel hardware icons matching official MLH hardware rewards
function MlhPrizeIcon({ title }: { title: string }) {
  const key = title.toLowerCase();
  if (key.includes("gemini")) {
    return (
      <svg viewBox="0 0 28 18" width="38" height="24" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="0" y="2" width="28" height="14" fill="#090d21" />
        <rect x="2" y="4" width="24" height="10" fill="#2563EB" />
        <path fill="#fff0d1" d="M4 6h3v2H4zm4 0h3v2H8zm4 0h3v2h-3zm4 0h3v2h-3zm4 0h4v2h-4zM4 10h4v2H4zm5 0h10v2H9zm11 0h4v2h-4z" />
        <rect x="12" y="0" width="2" height="2" fill="#FACC15" />
      </svg>
    );
  }
  if (key.includes("vultr")) {
    return (
      <svg viewBox="0 0 24 24" width="32" height="32" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="11" y="1" width="2" height="4" fill="#FACC15" />
        <rect x="5" y="5" width="14" height="11" fill="#38BDF8" />
        <rect x="7" y="7" width="10" height="7" fill="#090d21" />
        <rect x="8" y="9" width="3" height="3" fill="#FACC15" />
        <rect x="13" y="9" width="3" height="3" fill="#FACC15" />
        <rect x="3" y="16" width="18" height="4" fill="#2563EB" />
        <rect x="4" y="20" width="4" height="3" fill="#090d21" />
        <rect x="16" y="20" width="4" height="3" fill="#090d21" />
      </svg>
    );
  }
  if (key.includes("solana")) {
    return (
      <svg viewBox="0 0 24 20" width="32" height="26" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="2" y="4" width="20" height="12" fill="#090d21" />
        <rect x="4" y="6" width="16" height="8" fill="#1e2959" />
        <rect x="6" y="8" width="8" height="4" fill="#38BDF8" />
        <rect x="16" y="8" width="2" height="4" fill="#FACC15" />
        <rect x="9" y="1" width="6" height="3" fill="#94a3b8" />
      </svg>
    );
  }
  if (key.includes("entire")) {
    return (
      <svg viewBox="0 0 28 18" width="36" height="24" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="2" y="4" width="20" height="12" fill="#2563EB" />
        <rect x="16" y="6" width="8" height="8" fill="#090d21" />
        <rect x="18" y="8" width="4" height="4" fill="#38BDF8" />
        <path fill="#FACC15" opacity="0.4" d="M24 6l4-3v12l-4-3z" />
        <rect x="5" y="7" width="6" height="2" fill="#fff0d1" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="32" height="32" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" fill="#FACC15" />
      <rect x="5" y="6" width="14" height="12" fill="#090d21" />
      <path fill="#FACC15" d="M9 8h6v4h-2v2h-2v-3h2V9H9zm2 7h2v2h-2z" />
    </svg>
  );
}

export function PrizesInteractive() {
  const [activeId, setActiveId] = useState(prizeGroups[0].id);
  const navRef = useRef<HTMLElement>(null);
  const lockedRef = useRef(false);
  const lockTimerRef = useRef(0);

  useEffect(() => {
    function onScroll() {
      if (lockedRef.current) return;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 32;
      if (atBottom) {
        setActiveId(prizeGroups[prizeGroups.length - 1].id);
        return;
      }
      const stickyBottom = navRef.current?.getBoundingClientRect().bottom ?? 150;
      const threshold = stickyBottom + 28;
      let current = prizeGroups[0].id;
      for (const g of prizeGroups) {
        const el = document.getElementById(g.id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = g.id;
        }
      }
      setActiveId(current);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(lockTimerRef.current);
    };
  }, []);

  function jumpTo(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
    e.preventDefault();
    setActiveId(id);
    lockedRef.current = true;
    clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => {
      lockedRef.current = false;
    }, 700);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  }

  return (
    <>
      <nav
        ref={navRef}
        className="award-index pv-sticky-nav"
        aria-label="Prize breakdown"
      >
        {prizeGroups.map((group) => (
          <a
            key={group.id}
            href={`#${group.id}`}
            aria-current={activeId === group.id ? "true" : undefined}
            className={activeId === group.id ? "is-active" : undefined}
            onClick={(e) => jumpTo(e, group.id)}
          >
            <span>{group.payout}</span>
            <strong className="rupee-num">
              {group.payout === "Cash" ? cashPool : group.name}
            </strong>
          </a>
        ))}
      </nav>

      <div className="award-floor pv-floor-upgraded">
        {prizeGroups.map((group) => {
          const isAdaption = group.id === "adaption";
          return (
            <section
              className={`award-case pv-arcade-case ${isAdaption ? "pv-case-split" : ""}`}
              key={group.id}
              id={group.id}
            >
              <div className="pv-case-bar">
                <span>{`${group.role.toUpperCase()} // ${group.payout.toUpperCase()}`}</span>
                <span aria-hidden="true">◆</span>
              </div>

              {isAdaption ? (
                <div className="pv-adaption-grid">
                  <div className="pv-adaption-info">
                    <header className="pv-case-head">
                      <GroupMark group={group} size={50} />
                      <div>
                        <p className="pixel-label">
                          {group.role} · {group.payout}
                        </p>
                        <h2>{group.name}</h2>
                      </div>
                    </header>
                    <p>{group.tagline}</p>
                    {group.about && <p className="pv-about">{group.about}</p>}
                  </div>
                  <div className="pv-adaption-highlight">
                    {group.awards?.map((a) => (
                      <div key={a.title} className="pv-adaption-card">
                        <span className="pv-rank-tag">PARTNER AWARD</span>
                        <h3>{a.title}</h3>
                        <strong>{a.reward}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  <header className="pv-case-head">
                    {group.logo && group.logoIsName ? (
                      <h2>
                        <Image
                          src={group.logo}
                          alt={group.name}
                          width={120}
                          height={50}
                          style={{ height: "auto" }}
                        />
                      </h2>
                    ) : (
                      <>
                        <GroupMark group={group} size={50} />
                        <div>
                          <p className="pixel-label">
                            {group.role} · {group.payout}
                          </p>
                          <h2>{group.name}</h2>
                        </div>
                      </>
                    )}
                  </header>

                  <p>{group.tagline}</p>
                  {group.about && <p className="pv-about">{group.about}</p>}

                  {group.podium && group.role === "Organizer" && (
                    <ol className="medal-stage pv-medal-stage">
                      {group.podium.map((p) => (
                        <li key={p.place} className={`pv-step-${p.place}`}>
                          <Image
                            alt=""
                            src="/pixel/trophy.png"
                            width={64}
                            height={64}
                            unoptimized
                          />
                          <span className="pv-medal-title">{p.title}</span>
                          <strong className="rupee-num">{p.display}</strong>
                        </li>
                      ))}
                    </ol>
                  )}

                  {group.podium && group.role !== "Organizer" && (
                    <ul className="pv-card-grid">
                      {group.podium.map((p) => (
                        <li key={p.place} className="pv-reward-card">
                          <span className="pv-rank-tag">#{p.place}</span>
                          <span>{p.title}</span>
                          <strong>{p.display}</strong>
                        </li>
                      ))}
                    </ul>
                  )}

                  {group.awards && group.role === "Organizer" && (
                    <ul className="pv-special-grid">
                      {group.awards.map((a) => (
                        <li key={a.title} className="pv-special-card">
                          <span className="pv-special-star" aria-hidden="true">★</span>
                          <div>
                            <strong>{a.title}</strong>
                            <small>Special cash award</small>
                          </div>
                          <b className="rupee-num">{a.reward}</b>
                        </li>
                      ))}
                    </ul>
                  )}

                  {group.awards && group.id === "mlh" && (
                    <ul className="pv-mlh-grid">
                      {group.awards.map((a) => (
                        <li key={a.title} className="pv-mlh-card">
                          <MlhPrizeIcon title={a.title} />
                          <div>
                            <strong>{a.title}</strong>
                            <span>{a.reward}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}

                  {group.awards && group.role !== "Organizer" && group.id !== "mlh" && (
                    <ul className="prize-ledger pv-ledger-upgraded">
                      {group.awards.map((a) => (
                        <li key={a.title}>
                          <span>
                            {a.title}
                            {a.open && " · Open to all"}
                          </span>
                          <strong className="rupee-num">{a.reward}</strong>
                        </li>
                      ))}
                    </ul>
                  )}

                  {group.note && <p className="case-note">{group.note}</p>}
                </>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}

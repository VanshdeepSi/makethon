"use client";

import { useEffect, useState } from "react";

export type NavItem = { id: string; label: string; sub?: string };

// Sticky section list for the prizes page. Highlights whichever section is in
// the middle of the screen, so you always know where you are.
export function PrizeNav({ items, children }: { items: NavItem[]; children?: React.ReactNode }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav className="pnav" aria-label="On this page">
      {children}
      <ul className="pnav-list">
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} className="pnav-link" aria-current={active === i.id ? "true" : undefined}>
              <span className="pnav-label">{i.label}</span>
              {i.sub && <span className="pnav-sub">{i.sub}</span>}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { event } from "@/config/event";
import { MlhTrustBadge } from "./MlhTrustBadge";
import { PacManCorridor } from "./arcade/PacManCorridor";
import { useArcade } from "./arcade/ArcadeContext";

// Strictly ordered to match homepage top-to-bottom scroll sequence:
// HOME -> TRACKS -> PRIZES -> TIMELINE -> SPONSORS -> TRAVEL
const destinations = [
  { name: "Home", href: "/", sectionId: "hero-section" },
  { name: "Tracks", href: "/tracks", sectionId: "tracks" },
  { name: "Prizes", href: "/prizes", sectionId: "prizes" },
  { name: "Timeline", href: "/timeline", sectionId: "schedule" },
  { name: "Sponsors", href: "/sponsors", sectionId: "sponsors" },
  { name: "Travel", href: "/reach", sectionId: "travel" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const mast = useRef<HTMLElement>(null);
  const requestedPath = useRef<string | null>(null);
  const [activeHomeSection, setActiveHomeSection] = useState("hero-section");
  const { intro } = useArcade();

  useLayoutEffect(() => {
    if (requestedPath.current === pathname) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      requestedPath.current = null;
    }
  }, [pathname]);

  useEffect(() => {
    let frame = 0;
    function measure() {
      const y = window.scrollY;
      mast.current?.toggleAttribute("data-scrolled", y > 12);
      mast.current?.toggleAttribute("data-compact-badge", y > 80);

      if (pathname === "/") {
        const threshold = Math.min(240, window.innerHeight * 0.35);
        const markers: [string, string][] = [
          ["hero-section", "hero-section"],
          ["about", "hero-section"],
          ["tracks", "tracks"],
          ["prizes", "prizes"],
          ["schedule", "schedule"],
          ["sponsors", "sponsors"],
        ];
        let current = "hero-section";
        for (const [id, navKey] of markers) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= threshold) {
            current = navKey;
          }
        }
        // Highlight Sponsors cleanly once it enters upper/mid viewport near the bottom
        const sponsorsEl = document.getElementById("sponsors");
        if (
          sponsorsEl &&
          sponsorsEl.getBoundingClientRect().top <= window.innerHeight * 0.58
        ) {
          current = "sponsors";
        }
        setActiveHomeSection(current);
      }
      frame = 0;
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    measure();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  function isActive(item: (typeof destinations)[number]) {
    if (pathname === "/") return activeHomeSection === item.sectionId;
    return pathname === item.href;
  }

  return (
    <header className="site-mast arcade-nav" ref={mast} inert={intro || undefined}>
      <PacManCorridor />
      <div className="arcade-nav-row">
        <div className="arcade-nav-left">
          <Link
            className="arcade-brand"
            href="/"
            aria-label={`${event.name} home, hosted by ${event.host}`}
            scroll={false}
            onNavigate={() => {
              if (pathname === "/") {
                window.scrollTo({ top: 0, behavior: "smooth" });
              } else {
                requestedPath.current = "/";
              }
            }}
          >
            <Image
              src="/brand/mlsc-logo.png"
              width={36}
              height={32}
              style={{ height: "auto" }}
              alt=""
            />
            <span className="brand-lockup">
              <strong className="brand-org">
                MLSC<span className="brand-org-ext"> TIET</span>
              </strong>
              <small className="brand-presents">PRESENTS</small>
            </span>
          </Link>
          <span className="nav-brand-divider" aria-hidden="true" />
        </div>

        <nav className="arcade-nav-links" aria-label="Main navigation">
          {destinations.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item) ? "page" : undefined}
              scroll={false}
              onNavigate={(navigation) => {
                if (pathname !== item.href) {
                  requestedPath.current = item.href;
                  return;
                }
                if (window.location.hash) {
                  navigation.preventDefault();
                  const oldURL = window.location.href;
                  window.history.pushState(null, "", item.href);
                  window.dispatchEvent(
                    new HashChangeEvent("hashchange", {
                      oldURL,
                      newURL: window.location.href,
                    }),
                  );
                }
                window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
              }}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="arcade-nav-right">
          <a
            className="arcade-apply-btn"
            href={event.devfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            APPLY
          </a>
        </div>
      </div>

      <MlhTrustBadge />
    </header>
  );
}

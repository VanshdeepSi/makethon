"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { RotateCcw, Menu, X } from "lucide-react";
import { event } from "@/config/event";
import { MlhTrustBadge } from "./MlhTrustBadge";
import { PacManCorridor } from "./arcade/PacManCorridor";
import { useArcade } from "./arcade/ArcadeContext";

const destinations = [
  { name: "Home", href: "/", sectionId: "hero-section" },
  { name: "Tracks", href: "/tracks", sectionId: "tracks" },
  { name: "Timeline", href: "/timeline", sectionId: "schedule" },
  { name: "Prizes", href: "/prizes", sectionId: "prizes" },
  { name: "Sponsors", href: "/sponsors", sectionId: "sponsors" },
  { name: "Travel", href: "/reach", sectionId: "travel" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const mast = useRef<HTMLElement>(null);
  const requestedPath = useRef<string | null>(null);
  const [activeHomeSection, setActiveHomeSection] = useState("hero-section");
  const { intro, replayIntro } = useArcade();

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
        const markers: [string, string][] = [
          ["hero-section", "hero-section"],
          ["about", "hero-section"],
          ["tracks", "tracks"],
          ["prizes", "prizes"],
          ["schedule", "schedule"],
          ["apply", ""],
          ["faq", ""],
          ["finish", ""],
        ];
        let current = "hero-section";
        for (const [id, navKey] of markers) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 180) current = navKey;
        }
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
          current = "";
        }
        setActiveHomeSection(current);
      }
      frame = 0;
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    window.addEventListener("scroll", schedule, { passive: true });
    measure();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
    };
  }, [pathname]);

  function isActive(item: (typeof destinations)[number]) {
    if (pathname === "/") return activeHomeSection === item.sectionId;
    return pathname === item.href;
  }

  function entry(item: (typeof destinations)[number]) {
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={isActive(item) ? "page" : undefined}
        scroll={false}
        onNavigate={(navigation) => {
          dialog.current?.close();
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
    );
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
          {destinations.map((item) => entry(item))}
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
          <button
            type="button"
            className="arcade-menu-btn"
            onClick={() => dialog.current?.showModal()}
            aria-haspopup="dialog"
            aria-controls="site-menu"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        id="site-menu"
        className="site-menu arcade-drawer"
        aria-labelledby="menu-title"
        onClick={(e) => {
          if (e.target !== e.currentTarget) return;
          const box = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < box.left ||
            e.clientX > box.right ||
            e.clientY < box.top ||
            e.clientY > box.bottom
          ) {
            e.currentTarget.close();
          }
        }}
      >
        <div className="menu-heading">
          <h2 id="menu-title">MAKEATHON 9.0</h2>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>
        <nav aria-label="More destinations">
          {destinations.map((item) => entry(item))}
          <Link href="/#about" onClick={() => dialog.current?.close()}>
            About the event
          </Link>
        </nav>
        <div className="menu-arcade-row is-single">
          <button
            type="button"
            className="menu-replay-btn"
            onClick={() => {
              dialog.current?.close();
              replayIntro();
            }}
          >
            <RotateCcw size={15} />
            <span>Replay 3D intro</span>
          </button>
        </div>
        <a
          className="menu-apply"
          href={event.devfolioUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => dialog.current?.close()}
        >
          Apply on Devfolio
        </a>
      </dialog>
      <MlhTrustBadge />
    </header>
  );
}

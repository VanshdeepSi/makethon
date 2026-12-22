"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";
import { event } from "@/config/event";
import { MlhTrustBadge } from "./MlhTrustBadge";

const destinations = [
  { name: "Home", href: "/" },
  { name: "Tracks", href: "/tracks" },
  { name: "Timeline", href: "/timeline" },
  { name: "Prizes", href: "/prizes" },
  { name: "Sponsors", href: "/sponsors" },
  { name: "Travel", href: "/reach" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const mast = useRef<HTMLElement>(null);
  const requestedPath = useRef<string | null>(null);
  useLayoutEffect(() => {
    if (requestedPath.current === pathname) {
      window.scrollTo({ top: 0, behavior: "instant" });
      requestedPath.current = null;
    }
  }, [pathname]);
  const progress = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    let frame = 0;
    let length = 0;
    function measure() {
      const y = window.scrollY;
      mast.current?.toggleAttribute("data-scrolled", y > 12);
      mast.current?.toggleAttribute("data-compact-badge", y > 80);
      const fraction = length > 0 ? Math.min(1, Math.max(0, y / length)) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${fraction})`;
      frame = 0;
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    function updateLength() {
      length = document.documentElement.scrollHeight - window.innerHeight;
      schedule();
    }
    const resize = new ResizeObserver(updateLength);
    resize.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", updateLength);
    updateLength();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", updateLength);
    };
  }, [pathname]);

  function entry(item: typeof destinations[number], extended = false) {
    return (
      <Link key={item.href} href={item.href} className={extended ? "dock-extended" : undefined}
        aria-current={pathname === item.href ? "page" : undefined} scroll={false}
        onNavigate={navigation => {
          dialog.current?.close();
          if (pathname !== item.href) {
            requestedPath.current = item.href;
            return;
          }
          if (window.location.hash) {
            navigation.preventDefault();
            const oldURL = window.location.href;
            window.history.pushState(null, "", item.href);
            window.dispatchEvent(new HashChangeEvent("hashchange", { oldURL, newURL: window.location.href }));
          }
          window.scrollTo({ top: 0, behavior: "instant" });
        }}>
        {item.name}
      </Link>
    );
  }
  return (
    <header className="site-mast" ref={mast}>
      <div className="mast-row wrap">
        <Link className="mast-brand" href="/" aria-label={`${event.name} home, hosted by ${event.host}`}>
          <Image src="/brand/mlsc-logo.png" width={56} height={49} alt="" />
          <span className="mast-full">{event.host}<small>{pathname === "/" ? "presents" : event.name}</small></span>
          <span className="mast-short">{event.hostShort}<small>{event.name}</small></span>
        </Link>
        <nav className="event-dock" aria-label="Main navigation">
          {destinations.map((item, i) => entry(item, i > 2))}
          <button className="dock-menu" onClick={() => dialog.current?.showModal()} aria-haspopup="dialog" aria-controls="site-menu">
            Menu
          </button>
          <a className="dock-apply" href={event.devfolioUrl} target="_blank" rel="noreferrer">Apply</a>
        </nav>
      </div>
      <dialog ref={dialog} id="site-menu" className="site-menu" aria-labelledby="menu-title"
        onClick={e => {
          if (e.target !== e.currentTarget) return;
          const box = e.currentTarget.getBoundingClientRect();
          if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) {
            e.currentTarget.close();
          }
        }}>
        <div className="menu-heading">
          <h2 id="menu-title">Menu</h2>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close menu">Close</button>
        </div>
        <nav aria-label="More destinations">
          {destinations.map(item => entry(item))}
          <Link href="/#about" onClick={() => dialog.current?.close()}>About the event</Link>
        </nav>
        <a className="menu-apply" href={event.devfolioUrl} target="_blank" rel="noreferrer"
          onClick={() => dialog.current?.close()}>Apply on Devfolio</a>
      </dialog>
      <span className="reading-progress" ref={progress} aria-hidden="true" />
      <MlhTrustBadge />
    </header>
  );
}

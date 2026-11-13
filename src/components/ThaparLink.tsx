"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { event } from "@/config/event";

// Next keeps the old scroll offset when the new page is already "visible", which
// dropped visitors halfway down /reach. Navigate, then pin to the top.
function useToTop() {
  const router = useRouter();
  return (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Let modified clicks (new tab, etc.) behave like a normal link.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    router.push(event.reachUrl, { scroll: false });
    const deadline = performance.now() + 5_000;
    requestAnimationFrame(function toTop() {
      if (window.location.pathname !== event.reachUrl) {
        // Stop polling if navigation fails or is superseded by another link.
        if (performance.now() < deadline) requestAnimationFrame(toTop);
        return;
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    });
  };
}

// Every mention of the institute links to our own travel guide at /reach.
// The underline draws in on hover and a small arrow slides out (see .thapar-link).
export function ThaparLink({
  children = event.institute,
  className = "",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  const onClick = useToTop();
  return (
    <Link
      href={event.reachUrl}
      onClick={onClick}
      className={`thapar-link ${className}`}
      title="How to reach Thapar Institute of Engineering and Technology, Patiala"
    >
      {children}
      {/* The arrow is glued to the last word so it never wraps onto its own line. */}
      <svg className="thapar-link-arrow" viewBox="0 0 12 12" aria-hidden="true">
        <path d="M3 9 9 3M4.5 3H9v4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </Link>
  );
}

/** A clear button for the venue: tells visitors the travel guide exists. */
export function ReachButton({ className = "" }: { className?: string }) {
  const onClick = useToTop();
  return (
    <Link href={event.reachUrl} onClick={onClick} className={`reach-btn ${className}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className="reach-btn-pin">
        <path
          d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="9.5" r="2.5" fill="currentColor" />
      </svg>
      <span>How to reach</span>
      <svg viewBox="0 0 12 12" aria-hidden="true" className="reach-btn-arrow">
        <path d="M2 6h8M6.5 2.5 10 6l-3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    </Link>
  );
}

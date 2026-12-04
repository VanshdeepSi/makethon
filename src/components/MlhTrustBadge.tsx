"use client";

import { useEffect, useRef, useState } from "react";
import { mlhTrustBadge } from "@/config/registration";

const badgeFallback = "/brand/mlh-trust-badge-2027-white.svg";

function showLocalBadge(img: HTMLImageElement) {
  if (img.getAttribute("src") !== badgeFallback) img.src = badgeFallback;
}

// MLH's official trust badge, hung from the right end of the sticky header like
// a ribbon. It is full size at the top of the page and shrinks once the reader
// scrolls, so it stays visible without covering the content underneath.
export function MlhTrustBadge() {
  const [compact, setCompact] = useState(false);

  const image = useRef<HTMLImageElement>(null);
  useEffect(() => {
    // A cached network error can arrive before React attaches the error handler.
    if (image.current?.complete && !image.current.naturalWidth) showLocalBadge(image.current);
    const update = () => setCompact(window.scrollY > 80);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <div className="mlh-slot">
      <a
        id="mlh-trust-badge"
        href={mlhTrustBadge.href}
        target="_blank"
        rel="noreferrer"
        data-compact={compact || undefined}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- MLH serves and logs this asset. */}
        <img
          ref={image}
          src={mlhTrustBadge.src}
          alt={mlhTrustBadge.alt}
          width={100}
          height={175}
          onError={e => showLocalBadge(e.currentTarget)}
        />
      </a>
    </div>
  );
}

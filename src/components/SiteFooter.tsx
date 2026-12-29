"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import gsap from "gsap";
import { RotateCcw, ArrowRight, MapPin } from "lucide-react";
import { event } from "@/config/event";
import { mlhLinks } from "@/config/registration";
import { SocialLinks } from "./SocialLinks";
import { ArcadeWordmark } from "./arcade/ArcadeWordmark";
import { useArcade } from "./arcade/ArcadeContext";
import { useMotion } from "@/lib/scroll";
import { PixelDivider } from "./transitions/PixelDivider";

const footerRoutes = [
  { label: "Home", href: "/" },
  { label: "Tracks", href: "/tracks" },
  { label: "Prizes", href: "/prizes" },
  { label: "Timeline", href: "/timeline" },
  { label: "Sponsors", href: "/sponsors" },
  { label: "Travel", href: "/reach" },
] as const;

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Thapar+Institute+of+Engineering+and+Technology,+Patiala";
const APPLE_MAPS_URL =
  "https://maps.apple.com/?q=Thapar+Institute+of+Engineering+and+Technology,+Patiala&ll=30.3564,76.3647";

function isAppleMapsPlatform() {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isMacSafari =
    /Macintosh|Mac OS X/.test(ua) &&
    /Safari\//.test(ua) &&
    !/Chrome|Chromium|Edg|OPR|Firefox/.test(ua);
  return isIOS || isMacSafari;
}

// Crisp OG stepped pixel skyline horizon transitioning from bright cobalt CTA into midnight footer.
function OgSkylineDivider() {
  return (
    <div className="og-horizon" aria-hidden="true">
      <svg
        viewBox="0 0 1200 54"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
      >
        <path
          fill="#091026"
          d="M0 54V36h40V22h32v14h24V12h16v6h24v18h36V24h44v12h30V8h18v12h28v16h40V18h52v18h32V26h26V10h16v14h32v12h42V20h54v16h28V6h20v16h26v14h36V24h48v12h32V14h18v8h28v14h42V22h48v14h30V10h20v14h26v12h40V20h48v16h34V24h26v12h34v18Z"
        />
        <path
          fill="#2563EB"
          d="M40 22h32v2H40zm56-10h16v2H96zm116-4h18v2h-18zm180 10h52v2h-52zm220-12h20v2h-20zm224 8h18v2h-18zm200-4h20v2h-20z"
        />
        <path
          fill="#FACC15"
          d="M104 20h4v4h-4zm158-4h4v4h-4zm198 6h4v4h-4zm218-8h4v4h-4zm198 10h4v4h-4zm194-4h4v4h-4z"
        />
      </svg>
    </div>
  );
}

export function SiteFooter() {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const { replayIntro } = useArcade();
  const isHome = pathname === "/";

  function handleMapsClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    if (isAppleMapsPlatform()) {
      e.preventDefault();
      window.open(APPLE_MAPS_URL, "_blank", "noopener,noreferrer");
    }
  }

  useMotion(ref, () => {
    const scope = ref.current!;
    const signoff = scope.querySelector(".signoff");
    if (signoff) {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: signoff,
            start: "top 97%",
            end: "clamp(top 65%)",
            scrub: 0.15,
          },
        })
        .from(scope.querySelectorAll(".arcade-wm-slot, .arcade-wm-stamp"), {
          yPercent: 45,
          scale: 0.52,
          opacity: 0,
          duration: 0.34,
          ease: "back.out(1.5)",
          stagger: 0.028,
        });
    }

    const confettiPieces = scope.querySelectorAll(".confetti i");
    if (confettiPieces.length) {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: scope.querySelector(".confetti-finale-top"),
            start: "top 95%",
            end: "center 55%",
            scrub: 0.16,
          },
        })
        .from(confettiPieces, {
          x: (i) => (i % 2 ? 1 : -1) * -75,
          y: 110,
          scale: 0.08,
          rotation: (i) => (i % 2 ? 215 : -215),
          duration: 0.48,
          stagger: 0.014,
          ease: "power3.out",
        });
    }
  });

  return (
    <div ref={ref} id="finish" className="hybrid-footer">
      {isHome && (
        <section className="cobalt-cta-band" aria-labelledby="finale-title">
          <PixelDivider
            fill="#1f3df0"
            accent="#FACC15"
            gold="#38BDF8"
            className="footer-wave"
          />
          <div className="wrap confetti-finale-top">
            <div className="confetti" aria-hidden="true">
              {Array.from({ length: 28 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    [i % 2 ? "right" : "left"]: ((i * 7) % 16) + "%",
                    top: ((i * 13) % 84) + "%",
                    rotate: ((i * 43) % 130) + "deg",
                  }}
                />
              ))}
            </div>
            <p className="finale-kicker">30–31 JAN 2027 · THAPAR INSTITUTE</p>
            <h2 id="finale-title">Ready to build?</h2>
            <p className="finale-sub">
              Free team registration for 2–4 students on Devfolio.
            </p>
            <a
              className="finale-btn"
              href={event.devfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Apply on Devfolio <ArrowRight size={18} />
            </a>
          </div>
        </section>
      )}

      <footer className={`og-footer-base compact-footer ${!isHome ? "is-subpage-footer" : ""}`}>
        {isHome ? (
          <OgSkylineDivider />
        ) : (
          <PixelDivider
            fill="#091026"
            accent="#2563EB"
            gold="#FACC15"
            className="footer-wave"
          />
        )}

        <div className="wrap og-footer-inner">
          <div className="signoff og-signoff">
            <Link href="/" aria-label={`${event.name} home`}>
              <ArcadeWordmark />
            </Link>
          </div>

          <nav className="footer-route-bar" aria-label="Footer navigation">
            {footerRoutes.map((route) => {
              const active = pathname === route.href;
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  className={`frb-tile ${active ? "is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                  onClick={() => {
                    if (active) {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }
                  }}
                >
                  <span className="frb-dot" aria-hidden="true" />
                  <span>{route.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="cobalt-footer-columns og-footer-columns footer-col-grid">
            <div className="footer-host">
              <div className="footer-logo-pair">
                <Image
                  src="/brand/mlsc-logo.png"
                  width={38}
                  height={34}
                  style={{ height: "auto" }}
                  alt="MLSC"
                />
                <span className="footer-tiet-badge">
                  <Image
                    src="/images/tiet-logo.png"
                    alt="Thapar Institute of Engineering and Technology"
                    width={429}
                    height={588}
                    className="footer-tiet-img"
                  />
                </span>
              </div>
              <div className="footer-host-copy">
                <strong>{event.host}</strong>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleMapsClick}
                  className="footer-maps-link"
                  title="Open Thapar Institute in Maps"
                >
                  <MapPin size={14} className="footer-maps-pin" aria-hidden="true" />
                  <span>
                    Thapar Institute of Engineering &amp; Technology,{" "}
                    <span className="footer-maps-nowrap">Patiala&nbsp;↗</span>
                  </span>
                </a>
                <a
                  className="chapter-site"
                  href="https://mlsctiet.com"
                  target="_blank"
                  rel="noreferrer"
                >
                  mlsctiet.com
                </a>
              </div>
            </div>

            <nav aria-label="Event information" className="footer-col-pair">
              <h3>Resources</h3>
              <Link href="/#faq">Frequently asked questions</Link>
              <a href={mlhLinks.codeOfConduct} target="_blank" rel="noreferrer">
                MLH Code of Conduct ↗
              </a>
              <Link href="/reach">Getting to campus</Link>
            </nav>

            <div className="footer-col-pair">
              <h3>Get in touch</h3>
              <Link href="/contact">Contact us</Link>
              <a href={`mailto:${event.email}`}>{event.email}</a>
              <Link href="/sponsors">Sponsor Makeathon →</Link>
              <SocialLinks />
            </div>
          </div>

          <div className="cobalt-footer-bottom">
            <div className="footer-partners">
              <div>
                <span>Platform partner</span>
                <a href="https://devfolio.co" target="_blank" rel="noreferrer">
                  <Image
                    src="/brand/devfolio-white.png"
                    alt="DEVFOLIO LOGO"
                    width={96}
                    height={20}
                    style={{ height: "auto" }}
                  />
                </a>
              </div>
              <div>
                <span>Official member event of</span>
                <a href="https://www.mlh.com" target="_blank" rel="noreferrer">
                  <Image
                    src="/sponsors/mlh.svg"
                    alt="Major League Hacking"
                    width={64}
                    height={26}
                    style={{ height: "auto" }}
                  />
                </a>
              </div>
            </div>

            <div className="footer-mast-actions">
              <button
                type="button"
                className="replay-intro-btn"
                onClick={replayIntro}
              >
                <RotateCcw size={14} aria-hidden="true" />
                <span>REPLAY 3D INTRO</span>
              </button>
              <a href="#top" className="return-top">
                Back to top ↑
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import gsap from "gsap";
import { RotateCcw, ArrowRight } from "lucide-react";
import { event } from "@/config/event";
import { mlhLinks } from "@/config/registration";
import { SocialLinks } from "./SocialLinks";
import { ThaparLink } from "./ThaparLink";
import { ArcadeWordmark } from "./arcade/ArcadeWordmark";
import { useArcade } from "./arcade/ArcadeContext";
import { useMotion } from "@/lib/scroll";
import { PixelDivider } from "./transitions/PixelDivider";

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

// Subtle OG miniature arcade status bar paired above the 2x2 spec table.
function OgStatusStrip() {
  return (
    <div className="og-status-strip" aria-hidden="true">
      <div className="og-status-left">
        <span className="og-led" />
        <span>SYS: ONLINE // BUILD 9.0</span>
      </div>
      <div className="og-mini-monitors">
        {[0, 1, 2].map((i) => (
          <svg key={i} viewBox="0 0 18 15" width="22" height="18" shapeRendering="crispEdges">
            <rect x="0" y="0" width="18" height="11" fill="#2563EB" />
            <rect x="2" y="2" width="14" height="7" fill="#091026" />
            <rect
              x="4"
              y="4"
              width={i === 1 ? "10" : "6"}
              height="2"
              fill={i === 2 ? "#FACC15" : "#38BDF8"}
            />
            <rect x="6" y="11" width="6" height="2" fill="#465281" />
            <rect x="4" y="13" width="10" height="2" fill="#2563EB" />
          </svg>
        ))}
        <span className="og-status-tag">PATIALA · IN</span>
      </div>
    </div>
  );
}

export function SiteFooter() {
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);
  const { replayIntro } = useArcade();
  const isHome = pathname === "/";

  useMotion(ref, () => {
    const scope = ref.current!;
    const signoff = scope.querySelector(".signoff");
    if (signoff) {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: signoff,
            start: "top 97%",
            end: "clamp(top 55%)",
            scrub: 0.15,
          },
        })
        .from(scope.querySelectorAll(".arcade-wm-slot, .arcade-wm-stamp"), {
          yPercent: 55,
          scale: 0.45,
          opacity: 0,
          duration: 0.36,
          ease: "back.out(1.5)",
          stagger: 0.03,
        })
        .from(
          scope.querySelector(".title-block"),
          { scaleX: 0.15, transformOrigin: "left", duration: 0.3 },
          0.14,
        );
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
    <footer ref={ref} id="finish" className="hybrid-footer">
      {isHome && (
        <div className="cobalt-cta-band" aria-labelledby="finale-title">
          <PixelDivider fill="#1f3df0" accent="#FACC15" gold="#38BDF8" className="footer-wave" />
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
            <p className="finale-sub">Free team registration for 2–4 students on Devfolio.</p>
            <a
              className="finale-btn"
              href={event.devfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Apply on Devfolio <ArrowRight size={18} />
            </a>
          </div>
        </div>
      )}

      <div className={`og-footer-base ${!isHome ? "is-subpage-footer" : ""}`}>
        {isHome ? (
          <OgSkylineDivider />
        ) : (
          <PixelDivider fill="#091026" accent="#2563EB" gold="#FACC15" className="footer-wave" />
        )}

        <div className="wrap og-footer-inner">
          <div className="signoff og-signoff">
            <Link href="/" aria-label={`${event.name} home`}>
              <ArcadeWordmark />
            </Link>
          </div>

          <OgStatusStrip />

          <div className="title-block og-title-block">
            <span className="pip tl" aria-hidden="true" />
            <span className="pip tr" aria-hidden="true" />
            <span className="pip bl" aria-hidden="true" />
            <span className="pip br" aria-hidden="true" />
            <div>PROJECT: MAKEATHON 9.0</div>
            <div>ORGANIZER: MLSC TIET</div>
            <div>VENUE: THAPAR INSTITUTE, PATIALA</div>
            <a
              href="https://maps.google.com/?q=30.3564,76.3647"
              target="_blank"
              rel="noreferrer"
            >
              COORDS: 30.3564° N, 76.3647° E
            </a>
          </div>

          <div className="cobalt-footer-columns og-footer-columns">
            <div className="footer-host">
              <Image
                src="/brand/mlsc-logo.png"
                width={40}
                height={36}
                style={{ height: "auto" }}
                alt=""
              />
              <div>
                <strong>{event.host}</strong>
                <p>
                  <ThaparLink />, {event.city}.
                </p>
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

            <nav aria-label="Event information">
              <h3>Event info</h3>
              <Link href="/reach">Getting to campus</Link>
              <Link href="/#faq">Frequently asked questions</Link>
              <a href={mlhLinks.codeOfConduct} target="_blank" rel="noreferrer">
                MLH Code of Conduct ↗
              </a>
            </nav>

            <div>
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
                    width={104}
                    height={22}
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
                    width={70}
                    height={29}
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
                <RotateCcw size={15} aria-hidden="true" />
                <span>REPLAY 3D INTRO</span>
              </button>
              <a href="#top" className="return-top">
                Back to top ↑
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

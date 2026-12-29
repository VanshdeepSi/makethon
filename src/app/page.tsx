import Image from "next/image";
import { preload } from "react-dom";
import "./home.css";
import Link from "next/link";
import { BigCountdown } from "@/components/Countdown";
import { DevfolioButton } from "@/components/DevfolioButton";
import { BuildRoom } from "@/components/BuildRoom";
import { ThaparLink } from "@/components/ThaparLink";
import { event } from "@/config/event";
import { HeroMarquee } from "@/components/transitions/HeroMarquee";
import { HeroPhosphorWordmark } from "@/components/arcade/HeroPhosphorWordmark";
import { AboutFloorWindow } from "@/components/arcade/AboutFloorWindow";
import FileTransfer from "@/components/transitions/FileTransfer";
import { TracksDeck } from "@/components/arcade/TracksDeck";
import Launch from "@/components/transitions/Launch";
import { HomePrizesSection } from "@/components/arcade/HomePrizesSection";
import { WindingTimeline } from "@/components/arcade/WindingTimeline";
import { PixelDivider } from "@/components/transitions/PixelDivider";
import { FaqAccordion } from "@/components/arcade/FaqAccordion";
import { HomePartnersStrip } from "@/components/arcade/HomePartnersStrip";

const applySteps = [
  { when: "Open Devfolio", what: `Go to the ${event.name} page on Devfolio and sign in.` },
  { when: "Form a team", what: "Teams have 2 to 4 people. Create a team or join one with a code." },
  { when: "Apply together", what: `Submit your application. The hackathon is on ${event.dateLabel}.` },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: event.name,
  startDate: event.startISO,
  endDate: event.endISO,
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: {
    "@type": "Place",
    name: event.venue,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Patiala",
      addressRegion: "Punjab",
      addressCountry: "IN",
    },
  },
  organizer: { "@type": "Organization", name: event.host, url: event.siteUrl },
  isAccessibleForFree: true,
};

export default function Home() {
  preload("/pixel/lab/room-still.webp", {
    as: "image",
    media: "(min-width: 761px)",
    fetchPriority: "high",
  });
  preload("/pixel/lab/mobile-bench.webp", {
    as: "image",
    media: "(max-width: 760px)",
    fetchPriority: "high",
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Exact 100svh above-the-fold hero — zero stats strip or marquee inside CRT preview */}
      <section id="hero-section" className="frontpage hero" aria-labelledby="hero-title">
        <BuildRoom>
          <p className="room-format">24-hour student hackathon</p>
          <h1 id="hero-title" className="hero-phosphor-title">
            <HeroPhosphorWordmark />
          </h1>
          <p className="room-where">
            <time dateTime={event.startISO}>30–31 January 2027</time>
            <span aria-hidden="true">✦</span>
            <ThaparLink>Thapar Institute, Patiala</ThaparLink>
          </p>
          <div className="front-actions">
            <DevfolioButton slug={event.devfolioSlug} />
            <Link href="/tracks">Explore tracks →</Link>
          </div>
        </BuildRoom>
      </section>

      <div className="lab-guide slate-band">
        <HeroMarquee />
        <AboutFloorWindow />
        <FileTransfer />
        <PixelDivider fill="#1f3df0" accent="#eab308" gold="#090d21" />
        <TracksDeck />
        <Launch />
        <HomePrizesSection />
        <PixelDivider fill="#1c2954" accent="#2563eb" gold="#eab308" />
        <WindingTimeline compact />
        <PixelDivider fill="#19253b" accent="#eab308" gold="#2563eb" />

        <section id="apply" className="apply-desk" aria-labelledby="apply-title">
          <div className="wrap entry-ticket">
            <div className="entry-face">
              <h2 id="apply-title">Apply for Makeathon</h2>
              <p>Free team registration on Devfolio.</p>
              <ol>
                {applySteps.map((step) => (
                  <li key={step.when}>
                    <strong>{step.when}</strong>
                    <p>{step.what}</p>
                  </li>
                ))}
              </ol>
              <DevfolioButton slug={event.devfolioSlug} />
            </div>
            <div className="entry-stub">
              <Image src="/pixel/rocket.png" width={72} height={72} alt="" unoptimized />
              <time dateTime={event.startISO}>{event.dateLabel}</time>
              <BigCountdown
                targetISO={event.startISO}
                label="Hackathon starts in"
                doneLabel={`${event.name} has started`}
              />
            </div>
          </div>
        </section>

        <section className="faq-band">
          <FaqAccordion />
        </section>

        <section id="sponsors" className="home-sponsors-band" aria-label="Official partners and sponsorship">
          <HomePartnersStrip />
          <aside className="expo-invite">
            <Link href="/sponsors" className="wrap">
              <Image src="/pixel/rooms/expo.png" alt="" width={360} height={116} unoptimized />
              <div>
                <h2>Sponsor Makeathon</h2>
                <p>
                  Workshops, sponsor-led challenges and opportunities to meet student builders.
                </p>
                <span>Visit the sponsor arcade →</span>
              </div>
            </Link>
          </aside>
        </section>
      </div>
    </>
  );
}

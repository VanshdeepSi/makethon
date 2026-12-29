import Image from "next/image";
import type { Metadata } from "next";
import { event } from "@/config/event";
import { ThaparLink } from "@/components/ThaparLink";
import { SponsorsTelemetry } from "@/components/arcade/SponsorsTelemetry";
import { MobileBackHome } from "@/components/arcade/MobileBackHome";
import { currentSponsors, pastSpeakers } from "@/config/sponsors";

export const metadata: Metadata = {
  title: "Sponsors",
  description: `Sponsor ${event.name}, the hackathon of the ${event.host} at ${event.institute}, on ${event.dateLabel}.`,
};

const mailto = (subject: string) =>
  `mailto:${event.sponsorEmail}?subject=${encodeURIComponent(subject)}`;

const pastSponsors = [
  ["GitHub", "github.svg", "https://github.com"],
  ["Postman", "postman.svg", "https://www.postman.com"],
  ["JetBrains", "jetbrains.svg", "https://www.jetbrains.com"],
  ["MLH", "mlh.svg", "https://www.mlh.com"],
  ["Polygon", "polygon.webp", "https://polygon.technology"],
  ["Juspay", "juspay.svg", "https://juspay.in"],
  ["Paytm", "paytm.svg", "https://paytm.com"],
  ["Jio", "jio.svg", "https://www.jio.com"],
  ["GeeksforGeeks", "geeksforgeeks.svg", "https://www.geeksforgeeks.org"],
  ["CodeChef", "codechef.svg", "https://www.codechef.com"],
  ["Coding Ninjas", "coding-ninjas.svg", "https://www.codingninjas.com"],
  ["Coding Blocks", "coding-blocks.png", "https://www.codingblocks.com"],
  ["Physics Wallah", "physics-wallah.svg", "https://www.pw.live"],
  ["Unstop", "unstop.svg", "https://unstop.com"],
  ["Coca-Cola", "coca-cola.svg", "https://www.coca-cola.com"],
  ["Tim Hortons", "tim-hortons.svg", "https://www.timhortons.com"],
] as const;

function tierAccent(tier: string) {
  const t = tier.toLowerCase();
  if (t.includes("power")) return "cab-gold";
  if (t.includes("event")) return "cab-cyan";
  if (t.includes("platform")) return "cab-cobalt";
  if (t.includes("hydration")) return "cab-mint";
  if (t.includes("media")) return "cab-pink";
  return "cab-violet";
}

export default function Sponsors() {
  const contact = mailto(`Sponsoring ${event.name}`);
  return (
    <article className="game-room expo-room">
      <header className="expo-sky sp-expo-hero">
        <div className="wrap expo-banner">
          <div>
            <MobileBackHome />
            <p className="pixel-label vault-kicker">Arcade Row · Partners</p>
            <h1>Sponsor arcade</h1>
            <p>Meet the partners behind {event.name}.</p>
            <a href={contact} className="drive-switch sp-cta-btn">
              Sponsor the event ↗
            </a>
          </div>
          <div className="sp-expo-art">
            <Image src="/pixel/rooms/expo.png" width={360} height={116} alt="" unoptimized />
            <span className="sp-glow-a" aria-hidden="true" />
            <span className="sp-glow-b" aria-hidden="true" />
          </div>
        </div>
      </header>

      <div className="wrap">
        <section aria-label="Current sponsors" className="booth-street sp-cabinets">
          {currentSponsors.flatMap(({ tier, sponsors }) =>
            sponsors.map((s) => (
              <a
                className={`expo-booth sp-cabinet ${tierAccent(tier)}`}
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="booth-sign">{tier}</span>
                <span className="booth-window">
                  <Image src={s.logo} alt={s.name} width={170} height={62} unoptimized />
                </span>
                <span className="booth-counter" aria-hidden="true">
                  {s.name} ↗
                </span>
              </a>
            )),
          )}
        </section>

        <section className="expo-program sp-program-grid">
          <header>
            <p className="pixel-label vault-kicker">Host briefing</p>
            <h2>Inside Makeathon</h2>
            <p>
              {event.host} brings student developers and designers to <ThaparLink />,{" "}
              {event.city}, on {event.dateLabel} for {event.durationLabel} of workshops,
              mentorship and overnight building in teams of 2 to 4.
            </p>
          </header>
          <SponsorsTelemetry />
        </section>

        <section className="expo-archive">
          <h2>From past MLSC events</h2>
          <div className="sp-past-marquee" aria-label="Past sponsors">
            <p className="pixel-label">Past sponsors</p>
            <ul className="archive-marks sp-past-grid">
              {pastSponsors.map(([name, file, href]) => (
                <li key={name}>
                  <a href={href} target="_blank" rel="noreferrer">
                    <Image src={`/sponsors/${file}`} alt={name} width={112} height={52} unoptimized />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="sp-speakers-wrap">
            <p className="pixel-label">Past speakers</p>
            <ul className="archive-speakers sp-speakers-grid">
              {pastSpeakers.map(([name, affiliation, photo]) => (
                <li key={name} className="sp-speaker-tile">
                  <Image src={`/speakers/${photo}`} alt="" width={68} height={68} />
                  <div>
                    <strong>{name}</strong>
                    <small>{affiliation}</small>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <p className="expo-contact" id="sponsorship-contacts">
          Sponsorship enquiries <a href={contact}>{event.sponsorEmail} ↗</a>
        </p>
      </div>
    </article>
  );
}

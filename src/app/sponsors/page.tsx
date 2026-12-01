import Image from "next/image";
import type { Metadata } from "next";
import { Wordmark } from "@/components/Wordmark";
import { event } from "@/config/event";
import { ThaparLink } from "@/components/ThaparLink";
import { audience, currentSponsors, pastSpeakers, socialReach } from "@/config/sponsors";

export const metadata: Metadata = {
  title: "Sponsors",
  description: `Sponsor ${event.name}, the hackathon of the ${event.host} at ${event.institute}, on ${event.dateLabel}.`,
};

const mailto = (subject: string) =>
  `mailto:${event.sponsorEmail}?subject=${encodeURIComponent(subject)}`;

// Past sponsors of MLSC events, as listed on mlsctiet.com.
const pastSponsors = [
  ["GitHub", "github.svg", "https://github.com"],
  ["Postman", "postman.svg", "https://www.postman.com"],
  ["JetBrains", "jetbrains.svg", "https://www.jetbrains.com"],
  ["MLH", "mlh.svg", "https://www.mlh.com"],
  ["Polygon", "polygon.png", "https://polygon.technology"],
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

export default function Sponsors() {
  return (
    <>
      <section className="sp-hero" aria-labelledby="sp-title">
        <div className="wrap">
          <p className="eyebrow">For sponsors</p>
          <h1 id="sp-title" className="sr-only">Sponsor {event.name}</h1>
          <div className="sp-poster">
            <Wordmark />
            <div className="sp-presented">
              <svg className="word-presented" viewBox="66 -714 6551 727" aria-hidden="true">
                <text x="0" y="0" letterSpacing="-30">
                  PRESENTED BY
                </text>
              </svg>
              <a className="sp-brand" href={mailto(`Sponsoring ${event.name}`)}>
                <span aria-hidden="true">Your brand</span>
                <span className="sr-only">Become a sponsor of {event.name}</span>
              </a>
            </div>
          </div>

          <p className="lede">
            {event.name} brings student developers and designers to <ThaparLink /> on{" "}
            {event.dateLabel} for a 24-hour hackathon, workshops and mentorship.
            Put your brand at the centre of the experience.
          </p>
        </div>
      </section>

      <a href={mailto(`Sponsoring ${event.name}`)} className="band band-cyan">
        <span className="wrap band-inner">
          <span>Email us</span>
          <span className="band-meta">{event.sponsorEmail}</span>
          <span aria-hidden="true">→</span>
        </span>
      </a>

      <section className="section" aria-labelledby="current-title">
        <div className="wrap split">
          <header className="sec-head">
            <h2 id="current-title">Current sponsors</h2>
            <p>The companies and communities backing {event.name}.</p>
          </header>
          <div className="tiers">
            {currentSponsors.map(({ tier, sponsors }) => (
              <div key={tier} className="tier">
                <h3>{tier}</h3>
                <ul>
                  {sponsors.map((s) => (
                    <li key={s.name}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`${s.name} website (opens in a new tab)`}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- mixed SVG/PNG logos at natural ratio */}
                        <img src={s.logo} alt={s.name} loading="lazy" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section audience-section" aria-labelledby="audience-title">
        <div className="wrap">
          <header className="audience-head">
            <h2 id="audience-title">The audience</h2>
          </header>
          <dl className="audience-grid">
            {audience.map(([value, label]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <p className="prose audience-note">
            Across engineering, management and science at TIET.
          </p>
          <div className="audience-socials">
            <h3>Our social media community</h3>
            <ul className="social-reach">
              {socialReach.map((social) => (
                <li key={social.id} className={`social-${social.id}`}>
                  <a href={social.href} target="_blank" rel="noopener noreferrer" aria-label={`MLSC on ${social.name}, ${social.reach} community (opens in a new tab)`}>
                    <Image src={`/brand/social-${social.id}.svg`} alt="" width={20} height={20} />
                    <span>{social.name}</span><b>{social.reach}</b>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <header className="sec-head">
            <h2>The event</h2>
          </header>
          <dl className="spec">
            <div>
              <dt>Dates</dt>
              <dd>{event.dateLabel}</dd>
            </div>
            <div>
              <dt>Format</dt>
              <dd>{event.durationLabel}, in person, overnight, teams of 2 to 4</dd>
            </div>
            <div>
              <dt>Venue</dt>
              <dd>
                <ThaparLink />, {event.city}
              </dd>
            </div>
            <div>
              <dt>Organiser</dt>
              <dd>{event.host}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <header className="sec-head">
            <h2>Past sponsors</h2>
            <p>Companies that have supported MLSC events before.</p>
          </header>
          <ul className="logos">
            {pastSponsors.map(([name, file, href]) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} website (opens in a new tab)`}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- mixed SVG/PNG logos at natural ratio */}
                  <img src={`/sponsors/${file}`} alt={name} loading="lazy" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <header className="sec-head">
            <h2>Past speakers</h2>
            <p>Speakers from previous MLSC events.</p>
          </header>
          <ul className="speaker-grid">
            {pastSpeakers.map(([name, affiliation, photo]) => (
              <li key={name} className="speaker-card">
                <Image src={`/speakers/${photo}`} alt={`Portrait of ${name}`} width={112} height={112} sizes="112px" />
                <div><b>{name}</b><span>{affiliation}</span></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="sponsorship-contacts">
        <div className="wrap split">
          <header className="sec-head">
            <h2>Let’s talk</h2>
          </header>
          <p className="big-copy">
            For sponsorship opportunities and more information, email us at{" "}
            <a href={mailto(`Sponsoring ${event.name}`)}>{event.sponsorEmail}</a>.
          </p>
        </div>
      </section>
    </>
  );
}

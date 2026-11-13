import Image from "next/image";
import { BigCountdown, Countdown } from "@/components/Countdown";
import { DevfolioButton } from "@/components/DevfolioButton";
import { PreregisterForm } from "@/components/PreregisterForm";
import { SocialLinks } from "@/components/SocialLinks";
import { ReachButton, ThaparLink } from "@/components/ThaparLink";
import { event, faqs } from "@/config/event";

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
    address: { "@type": "PostalAddress", addressLocality: "Patiala", addressRegion: "Punjab", addressCountry: "IN" },
  },
  organizer: { "@type": "Organization", name: event.host, url: event.siteUrl },
  isAccessibleForFree: true,
};

// Turns each mention of the institute inside a plain string into a ThaparLink.
function withThaparLinks(text: string) {
  return text.split(event.institute).flatMap((part, i) =>
    i === 0 ? [part] : [<ThaparLink key={i} />, part],
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* A compact wordmark above an introduction and the event details. */}
      <section className="poster" aria-labelledby="hero-title">
        <div className="wrap">
          <p className="poster-host">
            <span>{event.host}</span>
            <span>presents</span>
          </p>

          <h1 id="hero-title" className="sr-only">
            Makeathon 9.0
          </h1>
          <div className="poster-title">
            {/* Both words are SVGs cropped to their measured ink bounds (Space Grotesk 700). */}
            <svg className="word-make" viewBox="66 -714 5363 727" aria-hidden="true">
              <text x="0" y="0" letterSpacing="-45">
                MAKEATHON
              </text>
            </svg>
            <div className="poster-row">
              <div className="poster-intro">
                <svg className="word-nine" viewBox="40 -714 1331 727" aria-hidden="true">
                  <text x="0" y="0" letterSpacing="-60">
                    9.0
                  </text>
                </svg>
                <p className="poster-tagline">24 hours. One idea.<br />Make it real.</p>
                <p className="poster-description">
                  Build with students from across India, with mentors and workshops
                  to guide you.
                </p>
                <ul className="poster-highlights" aria-label="Participation at a glance">
                  <li>Teams of 2–5</li>
                  <li>Free to attend</li>
                </ul>
              </div>

              <div className="poster-side">
                <dl className="poster-facts">
                  <div>
                    <dt>Dates</dt>
                    <dd>
                      <time dateTime="2027-01-30">30</time>–<time dateTime="2027-01-31">31</time>{" "}
                      January 2027
                    </dd>
                  </div>
                  <div className="fact-venue">
                    <dt>Venue</dt>
                    <dd>
                      <ThaparLink>
                        <b>Thapar</b> Institute of Engineering and Technology, Patiala
                      </ThaparLink>
                    </dd>
                    <dd className="fact-venue-cta">
                      <ReachButton />
                    </dd>
                  </div>
                </dl>

                <BigCountdown
                  targetISO={event.releaseISO}
                  label="Registrations open in"
                  sub={`${event.releaseLabel}, on Devfolio`}
                  doneLabel="Registrations are open on Devfolio"
                />

                <div className="poster-actions">
                  <a href="#register" className="btn btn-primary">
                    Pre-register now
                  </a>
                  <DevfolioButton slug={event.devfolioSlug} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <a href="#register" className="band band-cyan">
        <span className="wrap band-inner">
          <span>Pre-register</span>
          <span className="band-meta">
            Registrations open {event.releaseLabel} · Event starts in{" "}
            <Countdown targetISO={event.startISO} />
          </span>
          <span aria-hidden="true">→</span>
        </span>
      </a>

      <section id="register" className="section">
        <div className="wrap split">
          <header className="sec-head">
            <h2>Pre-register</h2>
            <p>
              Leave your details and we will email you the day applications open on Devfolio. This
              is not an application, and it does not commit you to anything.
            </p>
            <SocialLinks />
          </header>
          <div className="panel">
            <PreregisterForm />
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="about-photo">
          <Image
            src="/photos/hacking.jpg"
            alt="Students coding late into the night at an MLSC hackathon"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
        <div className="about-copy">
          <p className="eyebrow">About</p>
          <p className="big-copy">
            Makeathon is the annual hackathon of the {event.host} at {event.institute}.
          </p>
          <ReachButton className="reach-btn-light" />
          <p className="prose">
            Students build software and hardware projects from scratch during a 24-hour hackathon, with mentors
            on the floor and workshops for first-timers. This is the ninth edition. Tracks, prizes
            and the full schedule will be announced on {event.releaseLabel}.
          </p>
          <dl className="numbers">
            <div>
              <dt>Edition</dt>
              <dd>9th</dd>
            </div>
            <div>
              <dt>Duration</dt>
              <dd>{event.durationLabel}</dd>
            </div>
            <div>
              <dt>Team size</dt>
              <dd>2–5</dd>
            </div>
            <div>
              <dt>Entry</dt>
              <dd>Free</dd>
            </div>
          </dl>
        </div>
      </section>

      <section id="faq" className="section">
        <div className="wrap split">
          <header className="sec-head">
            <h2>FAQ</h2>
            <p>
              Something else? Email <a href={`mailto:${event.email}`}>{event.email}</a>.
            </p>
          </header>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{withThaparLinks(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <a href="/sponsors" className="band band-blue">
        <span className="wrap band-inner">
          <span>Sponsor Makeathon 9.0</span>
          <span className="band-meta">Workshops, brand visibility and sponsor-led challenges</span>
          <span aria-hidden="true">→</span>
        </span>
      </a>
    </>
  );
}

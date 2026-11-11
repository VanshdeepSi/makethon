import Image from "next/image";
import { Countdown } from "@/components/Countdown";
import { DevfolioButton } from "@/components/DevfolioButton";
import { PreregisterForm } from "@/components/PreregisterForm";
import { SocialLinks } from "@/components/SocialLinks";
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

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Poster: the edition number is the image. */}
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
            {/* Both words are SVGs cropped to their measured ink bounds (Space Grotesk 700),
                so their edges sit exactly on the column edges and on each other. */}
            <svg className="word-make" viewBox="66 -714 5363 727" aria-hidden="true">
              <text x="0" y="0" letterSpacing="-45">
                MAKEATHON
              </text>
            </svg>
            <div className="poster-row">
              <svg className="word-nine" viewBox="40 -714 1331 727" aria-hidden="true">
                <text x="0" y="0" letterSpacing="-60">
                  9.0
                </text>
              </svg>
              <dl className="poster-facts">
                <div>
                  <dt>Dates</dt>
                  <dd>
                    <time dateTime="2027-01-30">30</time>–<time dateTime="2027-01-31">31</time>{" "}
                    January 2027
                  </dd>
                </div>
                <div>
                  <dt>Applications open</dt>
                  <dd>
                    {event.releaseLabel}, on{" "}
                    <a href={event.devfolioUrl} target="_blank" rel="noreferrer">
                      Devfolio
                    </a>
                  </dd>
                </div>
                <div className="fact-venue">
                  <dt>Venue</dt>
                  <dd>
                    <b>Thapar</b> Institute of Engineering and Technology, Patiala
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="poster-apply">
            <DevfolioButton slug={event.devfolioSlug} theme="dark" />
          </div>
        </div>
      </section>

      <a href="#register" className="band band-cyan">
        <span className="wrap band-inner">
          <span>Pre-register</span>
          <span className="band-meta">
            Applications open {event.releaseLabel} · Starts in <Countdown targetISO={event.startISO} />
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
                <p>{f.a}</p>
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

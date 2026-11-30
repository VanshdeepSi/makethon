import Image from "next/image";
import Link from "next/link";
import { BigCountdown, Countdown } from "@/components/Countdown";
import { DevfolioButton } from "@/components/DevfolioButton";
import { SocialLinks } from "@/components/SocialLinks";
import { ReachButton, ThaparLink } from "@/components/ThaparLink";
import { event, faqs } from "@/config/event";
import { cashPrize, prizeGroups, prizePool, usd, type PrizeGroup } from "@/config/prizes";
import { tracks, tracksAreSample } from "@/config/tracks";
import { InView } from "@/components/InView";
import { GroupMark, Odometer, PoolSplit, TrackIcon } from "@/components/PrizeParts";

const applySteps = [
  { when: "Open Devfolio", what: `Go to the ${event.name} page on Devfolio and sign in.` },
  { when: "Form a team", what: "Teams have 2 to 5 people. Create a team or join one with a code." },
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

// One line per prize group for the home summary: its biggest prize.
function groupHeadline(g: PrizeGroup) {
  const top = g.podium?.find((p) => p.place === 1);
  if (top) return `${top.title}: ${top.display}`;
  const award = g.awards?.[0];
  return award ? `${award.title}: ${award.amount !== undefined ? usd(award.amount) : award.reward}` : g.tagline ?? "";
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      {/* Hero: two statements, the event and the prize pool, then one strip of
          details underneath. */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap">
          <p className="hero-host">
            <span>{event.host} presents</span>
            <span className="hero-mlh">
              Official{" "}
              <a href="https://www.mlh.com" target="_blank" rel="noreferrer">
                MLH
              </a>{" "}
              Member Event · 2027 Season
            </span>
          </p>

          <h1 id="hero-title" className="sr-only">
            Makeathon 9.0
          </h1>
          <div className="hero-top">
            {/* SVGs cropped to their measured ink bounds (Space Grotesk 700). */}
            <svg className="hero-make" viewBox="66 -714 5363 727" aria-hidden="true">
              <text x="0" y="0" letterSpacing="-45">
                MAKEATHON
              </text>
            </svg>
            <p className="hero-tag">
              24 hours. One idea. <span>Make it real.</span>
            </p>
          </div>

          <div className="hero-row">
            <svg className="hero-nine" viewBox="40 -714 1331 727" aria-hidden="true">
              <text x="0" y="0" letterSpacing="-60">
                9.0
              </text>
            </svg>

            <InView className="hero-pool" threshold={0.1}>
              <Link href="/prizes" className="hero-pool-link">
                <span className="hero-pool-label">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="hero-cup">
                    <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4ZM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4" />
                  </svg>
                  Prize pool
                </span>
                <Odometer value={prizePool} className="hero-pool-num" />
                <span className="hero-pool-split" aria-hidden="true">
                  {prizeGroups.map((g, i) => (
                    <span key={g.id} style={{ "--w": g.upTo / prizePool, "--i": i } as React.CSSProperties} />
                  ))}
                </span>
                <span className="hero-pool-foot">
                  <span>
                    <b className="hero-cash">{usd(cashPrize)} cash</b> plus partner credits and
                    memberships
                  </span>
                  <span className="hero-pool-more">
                    See prizes <span aria-hidden="true">→</span>
                  </span>
                </span>
              </Link>
            </InView>
          </div>

          <div className="hero-strip">
            <dl className="hero-facts">
              <div>
                <dt>Dates</dt>
                <dd>
                  <time dateTime="2027-01-30">30</time>–<time dateTime="2027-01-31">31</time> Jan 2027
                </dd>
              </div>
              <div className="hero-venue">
                <dt>Venue</dt>
                <dd>
                  <ThaparLink>
                    <b>Thapar</b> Institute of Engineering and Technology, Patiala
                  </ThaparLink>
                </dd>
                <dd className="hero-venue-cta">
                  <ReachButton />
                </dd>
              </div>
            </dl>
            <BigCountdown
              className="bigcd-strip"
              targetISO={event.startISO}
              label="Applications open · Hackathon starts in"
              doneLabel={`${event.name} has started`}
            />
            <div className="hero-actions">
              <DevfolioButton slug={event.devfolioSlug} />
              <a href="#apply" className="btn btn-secondary">
                How to apply
              </a>
            </div>
          </div>
        </div>
      </section>

      <a href={event.devfolioUrl} target="_blank" rel="noopener noreferrer" className="band band-cyan">
        <span className="wrap band-inner">
          <span>Apply now</span>
          <span className="band-meta">
            Applications are open on Devfolio · Event starts in{" "}
            <Countdown targetISO={event.startISO} />
          </span>
          <span aria-hidden="true">→</span>
        </span>
      </a>

      <section id="apply" className="section">
        <div className="wrap split">
          <header className="sec-head">
            <h2>Apply</h2>
            <p>
              Applications for {event.name} are open on Devfolio. Applying is free, and you apply
              as a team.
            </p>
            <SocialLinks />
          </header>
          <div className="panel done">
            <ol className="done-steps">
              {applySteps.map((s, i) => (
                <li key={s.when}>
                  <span className="done-step-n">{String(i + 1).padStart(2, "0")}</span>
                  <span className="done-step-when">{s.when}</span>
                  <span className="done-step-what">{s.what}</span>
                </li>
              ))}
            </ol>
            <div className="done-actions">
              <DevfolioButton slug={event.devfolioSlug} />
            </div>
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
            on the floor and workshops for first-timers. This is the ninth edition. Applications are
            open on Devfolio.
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

      {/* Tracks at a glance; details on /tracks. */}
      <section id="tracks" className="section home-tracks" aria-labelledby="ht-title">
        <div className="wrap">
          <header className="home-sec-head">
            <div>
              <h2 id="ht-title">Tracks</h2>
              {tracksAreSample && <p>Sample tracks. Final list on {event.releaseLabel}.</p>}
            </div>
            <Link href="/tracks" className="btn home-sec-link">
              All tracks <span aria-hidden="true">→</span>
            </Link>
          </header>
          <ul className="hp-track-list">
            {tracks.map((t) => (
              <li key={t.id}>
                <Link href={`/tracks#${t.id}`} className="hp-track">
                  <TrackIcon track={t} />
                  <span className="hp-track-name">{t.name}</span>
                  <span className="hp-track-blurb">{t.blurb}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Prizes at a glance; details on /prizes. */}
      <section id="prizes" className="section home-prizes" aria-labelledby="hpz-title">
        <div className="wrap hp-grid">
          <InView className="hp-pool">
            <h2 id="hpz-title" className="hp-pool-title">Prizes</h2>
            <Odometer value={prizePool} className="hp-pool-num" />
            <PoolSplit compact />
          </InView>
          <div className="hp-groups">
            <ul className="hp-group-list">
              {prizeGroups.map((g) => (
                <li key={g.id}>
                  <Link href={`/prizes#${g.id}`} className="hp-group">
                    <GroupMark group={g} size={36} />
                    <span className="hp-group-id">
                      <span className="hp-group-role">
                        {g.role} · <span className={g.payout === "Cash" ? "payout-cash" : undefined}>{g.payout}</span>
                      </span>
                      <span className="hp-group-name">{g.name}</span>
                      <span className="hp-group-top">{groupHeadline(g)}</span>
                    </span>
                    <span className="hp-group-amt">{usd(g.upTo)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/prizes" className="btn btn-primary hp-cta">
              All prizes <span aria-hidden="true">→</span>
            </Link>
          </div>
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

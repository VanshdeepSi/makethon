import Image from "next/image";
import Link from "next/link";
import { BigCountdown } from "@/components/Countdown";
import { DevfolioButton } from "@/components/DevfolioButton";
import { PosterStage } from "@/components/PosterStage";
import { Wordmark } from "@/components/Wordmark";
import { SocialLinks } from "@/components/SocialLinks";
import { ReachButton, ThaparLink } from "@/components/ThaparLink";
import { event, faqs } from "@/config/event";
import { cashPrize, prizeGroups, prizePool, usd, type PrizeGroup } from "@/config/prizes";
import { tracks, tracksAreSample } from "@/config/tracks";
import { InView } from "@/components/InView";
import { GroupMark, Odometer, PoolSplit, TrackIcon } from "@/components/PrizeParts";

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

      <section className="frontpage" aria-labelledby="hero-title">
        <div className="wrap poster-sheet">
          <PosterStage>
            <Image className="poster-print" src="/pixel/floor-print.webp" width={520} height={470} priority unoptimized
              alt="A student coding at Makeathon, screen-printed over a blue pixel nine" />
            <div className="poster-type">
              <h1 id="hero-title"><Wordmark priority /></h1>
              <p className="poster-format">24-hour student hackathon</p>
              <time className="poster-date" dateTime={event.startISO}>
                <strong>30–31</strong><span>January <br />2027</span>
              </time>
              <ThaparLink>Thapar Institute, Patiala</ThaparLink>
              <div className="front-actions">
                <DevfolioButton slug={event.devfolioSlug} />
                <Link href="/tracks">Explore tracks →</Link>
              </div>
            </div>
          </PosterStage>
          <dl className="front-facts">
            <div><dt>Prize pool</dt><dd><Link href="/prizes">{usd(prizePool)} ↗</Link></dd><dd className="fact-note">{usd(cashPrize)} cash plus partner benefits</dd></div>
            <div><dt>Team size</dt><dd>2–4 students</dd></div>
            <div><dt>Entry</dt><dd>Free</dd></div>
          </dl>
        </div>
      </section>

      <section id="about" className="event-introduction wrap">
        <InView className="about-floor print-reveal">
          <h2>About Makeathon</h2>
          <Image src="/photos/makeathon-floor.webp" alt="Teams sharing tables on the Makeathon floor" width={1152} height={768} sizes="(max-width: 640px) 92vw, 32vw" />
        </InView>
        <div><p>Makeathon brings students to Patiala for 24 hours of building software and hardware together.</p>
          <p>This is the ninth edition of the annual hackathon organised by the {event.host}. Mentors are on the floor, with workshops for first-timers.</p>
          <ReachButton />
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

      <section id="apply" className="section">
        <div className="wrap split">
          <header className="sec-head">
            <h2>Apply</h2>
            <p>
              Applications for {event.name} are open on Devfolio. Applying is free, and you apply
              as a team.
            </p>
            <BigCountdown targetISO={event.startISO} label="Hackathon starts in" doneLabel={`${event.name} has started`} />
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

import Image from "next/image";
import { preload } from "react-dom";
import "./home.css";
import Link from "next/link";
import { BigCountdown } from "@/components/Countdown";
import { DevfolioButton } from "@/components/DevfolioButton";
import { BuildRoom } from "@/components/BuildRoom";
import { Wordmark } from "@/components/Wordmark";
import { SocialLinks } from "@/components/SocialLinks";
import { ReachButton, ThaparLink } from "@/components/ThaparLink";
import { event, faqs } from "@/config/event";
import { cashPool, prizeGroups, type PrizeGroup } from "@/config/prizes";
import { mainTracks, mlhTracks, tracks, tracksAreSample, type Track } from "@/config/tracks";
import { GroupMark, TrackIcon } from "@/components/PrizeParts";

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
  return award ? `${award.title}: ${award.reward}` : g.tagline ?? "";
}

// A shelf of floppy disks, numbered as in the track library.
function DiskRack({ items }: { items: Track[] }) {
  return (
    <ul className="disk-rack">
      {items.map(track => (
        <li key={track.id}><Link href={`/tracks#${track.id}`}>
          <span className="disk-shutter" aria-hidden="true"><i /></span>
          <span className="disk-label"><span className="disk-slot">{String(tracks.indexOf(track) + 1).padStart(2,"0")}</span>
            <TrackIcon track={track} /><strong>{track.name}</strong></span>
          <span className="disk-description">{track.blurb}</span>
        </Link></li>
      ))}
    </ul>
  );
}

export default function Home() {
  preload("/pixel/lab/room-still.webp", { as: "image", media: "(min-width: 761px)", fetchPriority: "high" });
  preload("/pixel/lab/mobile-bench.webp", { as: "image", media: "(max-width: 760px)", fetchPriority: "high" });
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <section className="frontpage" aria-labelledby="hero-title">
        <BuildRoom>
          <p className="room-format">24-hour student hackathon</p>
          <h1 id="hero-title"><Wordmark priority /></h1>
          <p className="room-where"><time dateTime={event.startISO}>30–31 January 2027</time><span aria-hidden="true">✦</span><ThaparLink>Thapar Institute, Patiala</ThaparLink></p>
          <div className="front-actions"><DevfolioButton slug={event.devfolioSlug} /><Link href="/tracks">Explore tracks →</Link></div>
        </BuildRoom>
        <div className="wrap">
          <dl className="front-facts">
            <div>
              <dt>Prize pool</dt>
              <dd><Link href="/prizes">{cashPool} ↗</Link></dd>
              <dd className="fact-note">Cash plus partner rewards</dd>
            </div>
            <div><dt>Team size</dt><dd>2–4 students</dd></div>
            <div><dt>Entry</dt><dd>Free</dd></div>
          </dl>
        </div>
      </section>

      <div className="lab-guide">
        <section id="about" className="floor-notes wrap" aria-labelledby="about-title">
          <figure className="floor-print">
            <Image src="/pixel/lab/team-floor.png" alt="Student teams working together on the Makeathon floor" width={360} height={240} unoptimized />
            <figcaption>Makeathon at Thapar Institute, Patiala</figcaption>
          </figure>
          <div className="floor-brief">
            <h2 id="about-title">On the hackathon floor</h2>
            <p>For 24 hours, students turn Thapar into a shared workshop for software and hardware. This is the ninth Makeathon organised by the {event.host}.</p>
            <p>Mentors work alongside teams, and first-timers can join hands-on workshops.</p>
            <dl><div><dt>Team size</dt><dd>2–4 students</dd></div><div><dt>Entry</dt><dd>Free</dd></div></dl>
            <ReachButton />
          </div>
        </section>

        <section id="tracks" className="disk-shelf" aria-labelledby="tracks-title">
          <div className="wrap">
            <header className="lab-heading"><h2 id="tracks-title">Choose a track</h2><Link href="/tracks">Open track library →</Link></header>
            {tracksAreSample && <p>Sample tracks. Final list on {event.releaseLabel}.</p>}
            <DiskRack items={mainTracks} />
            <h3 className="disk-subhead">MLH challenges</h3>
            <DiskRack items={mlhTracks} />
          </div>
        </section>

        <section id="prizes" className="reward-counter wrap" aria-labelledby="prizes-title">
          <div className="reward-display">
            <Image src="/pixel/rooms/vault.png" alt="" width={280} height={148} unoptimized />
            <div><h2 id="prizes-title">Prize pool</h2><strong>{cashPool}</strong>
              <p>In cash, plus partner credits, memberships and MLH prizes.</p></div>
          </div>
          <div className="reward-list">
            <h3>Prize breakdown</h3>
            <ul>{prizeGroups.map(group => <li key={group.id}><Link href={`/prizes#${group.id}`}>
              <GroupMark group={group} size={40} /><span>{group.name}<small>{groupHeadline(group)}</small></span>
              <strong>{group.payout === "Cash" ? cashPool : group.payout}{group.payout === "Cash" && <small>Cash</small>}</strong>
            </Link></li>)}</ul>
            <Link href="/prizes">See all prizes →</Link>
          </div>
        </section>

        <section id="apply" className="apply-desk" aria-labelledby="apply-title">
          <div className="wrap entry-ticket">
            <div className="entry-face"><h2 id="apply-title">Apply for Makeathon</h2>
              <p>Free team registration on Devfolio.</p>
              <ol>{applySteps.map(step => <li key={step.when}><strong>{step.when}</strong><p>{step.what}</p></li>)}</ol>
              <DevfolioButton slug={event.devfolioSlug} />
            </div>
            <div className="entry-stub">
              <Image src="/pixel/rocket.png" width={72} height={72} alt="" unoptimized />
              <time dateTime={event.startISO}>{event.dateLabel}</time>
              <BigCountdown targetISO={event.startISO} label="Hackathon starts in" doneLabel={`${event.name} has started`} />
            </div>
          </div>
        </section>

        <section id="faq" className="help-desk wrap" aria-labelledby="faq-title">
          <header><Image src="/pixel/monitor.png" alt="" width={112} height={112} unoptimized /><h2 id="faq-title">FAQ</h2>
            <p>Have another question?</p><a href={`mailto:${event.email}`}>{event.email}</a>
            <SocialLinks />
          </header>
          <div className="help-files">{faqs.map(f => <details key={f.q}><summary>{f.q}</summary><p>{withThaparLinks(f.a)}</p></details>)}</div>
        </section>
        <aside className="expo-invite">
          <Link href="/sponsors" className="wrap">
            <Image src="/pixel/rooms/expo.png" alt="" width={360} height={116} unoptimized />
            <div><h2>Sponsor Makeathon</h2><p>Workshops, sponsor-led challenges and opportunities to meet student builders.</p><span>Visit the sponsor arcade →</span></div>
          </Link>
        </aside>
      </div>
    </>
  );
}

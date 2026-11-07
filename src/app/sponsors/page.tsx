import type { Metadata } from "next";
import { event } from "@/config/event";

export const metadata: Metadata = {
  title: "Sponsors",
  description: `Sponsor ${event.name}, the hackathon of the ${event.host} at ${event.institute}, on ${event.dateLabel}.`,
};

const subject = encodeURIComponent(`Sponsoring ${event.name}`);

const ways = [
  ["Challenge track", "Set a problem statement and a prize for the best build on your platform."],
  ["Workshops", "Teach a session on day one, while teams are still choosing their tools."],
  ["Judges and mentors", "Send engineers to unblock teams and pick the winners."],
  ["Recruiting", "Meet participants in person and receive opted-in resumes after the event."],
] as const;

// Past sponsors of MLSC events, as listed on mlsctiet.com.
const pastSponsors = [
  ["GitHub", "github.svg"],
  ["Postman", "postman.svg"],
  ["JetBrains", "jetbrains.svg"],
  ["MLH", "mlh.svg"],
  ["Polygon", "polygon.png"],
  ["Juspay", "juspay.svg"],
  ["Paytm", "paytm.svg"],
  ["Jio", "jio.svg"],
  ["GeeksforGeeks", "geeksforgeeks.svg"],
  ["CodeChef", "codechef.svg"],
  ["Coding Ninjas", "coding-ninjas.svg"],
  ["Coding Blocks", "coding-blocks.png"],
  ["Physics Wallah", "physics-wallah.svg"],
  ["Unstop", "unstop.svg"],
  ["Coca-Cola", "coca-cola.svg"],
  ["Tim Hortons", "tim-hortons.svg"],
] as const;

export default function Sponsors() {
  return (
    <>
      <section className="sp-hero" aria-labelledby="sp-title">
        <div className="wrap">
          <p className="eyebrow">For sponsors</p>
          <h1 id="sp-title" className="sp-title">
            Back the <span>ninth</span> Makeathon.
          </h1>
          <p className="lede">
            {event.name} brings student developers and designers to {event.institute} on{" "}
            {event.dateLabel}. Sponsors run workshops, set challenges, judge, and hire.
          </p>
        </div>
      </section>

      <a href={`mailto:${event.sponsorEmail}?subject=${subject}`} className="band band-cyan">
        <span className="wrap band-inner">
          <span>Email us</span>
          <span className="band-meta">{event.sponsorEmail}</span>
          <span aria-hidden="true">→</span>
        </span>
      </a>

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
              <dd>In person, overnight, teams of 2 to 5</dd>
            </div>
            <div>
              <dt>Venue</dt>
              <dd>
                {event.institute}, {event.city}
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
            <h2>Ways in</h2>
          </header>
          <ul className="tiles">
            {ways.map(([title, body]) => (
              <li key={title}>
                <b>{title}</b>
                <span>{body}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <header className="sec-head">
            <h2>Past sponsors</h2>
            <p>Companies that have supported MLSC events before.</p>
          </header>
          <ul className="logos">
            {pastSponsors.map(([name, file]) => (
              <li key={name}>
                {/* eslint-disable-next-line @next/next/no-img-element -- mixed SVG/PNG logos at natural ratio */}
                <img src={`/sponsors/${file}`} alt={name} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <header className="sec-head">
            <h2>The team</h2>
          </header>
          <div>
            <p className="big-copy">
              Makeathon is run by the {event.host}, a student community at {event.institute}.
            </p>
            <p className="prose">
              The chapter runs workshops, study jams and hackathons through the year, and builds the
              MLSC Timetable used by students across the institute. Write to us for the sponsorship
              prospectus. We are happy to shape a package around your goals, whether that is a
              themed track, a workshop, recruiting, or product feedback.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

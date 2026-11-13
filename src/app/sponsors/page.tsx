import Image from "next/image";
import type { Metadata } from "next";
import { Wordmark } from "@/components/Wordmark";
import { event } from "@/config/event";
import { ThaparLink } from "@/components/ThaparLink";
import { audience, contacts, pastSpeakers, proposal, socialReach, tiers, type Sponsor, type Tier } from "@/config/sponsors";

export const metadata: Metadata = {
  title: "Sponsors",
  description: `Sponsor ${event.name}, the hackathon of the ${event.host} at ${event.institute}, on ${event.dateLabel}.`,
};

const mailto = (subject: string) =>
  `mailto:${event.sponsorEmail}?subject=${encodeURIComponent(subject)}`;

const ways = [
  ["Brand visibility", "Reach students through event collaterals, ceremony mentions and social media collaboration."],
  ["Event advertising", "Run your advertising material during the main event with a Power or Title package."],
  ["Sponsor-led challenges", "Shape a problem statement around your brand vision and use cases as a Title sponsor."],
  ["Workshops and CSR", "Host an expert-led session and explore CSR engagement through the Title package."],
] as const;

// Past sponsors of MLSC events, as listed on mlsctiet.com.
const pastSponsors = [
  ["GitHub", "github.svg", "https://github.com"],
  ["Postman", "postman.svg", "https://www.postman.com"],
  ["JetBrains", "jetbrains.svg", "https://www.jetbrains.com"],
  ["MLH", "mlh.svg", "https://mlh.io"],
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

function SponsorLogo({ sponsor }: { sponsor: Sponsor }) {
  // eslint-disable-next-line @next/next/no-img-element -- mixed SVG/PNG logos at natural ratio
  return <img src={`/sponsors/${sponsor.logo}`} alt={sponsor.name} />;
}

// A filled slot shows the sponsor's logo; an open slot is an invitation that
// opens an email about that tier.
function Slot({ tier, sponsor }: { tier: Tier; sponsor?: Sponsor }) {
  if (sponsor) {
    return sponsor.href ? (
      <a className="slot slot-filled" href={sponsor.href} target="_blank" rel="noreferrer">
        <SponsorLogo sponsor={sponsor} />
      </a>
    ) : (
      <div className="slot slot-filled">
        <SponsorLogo sponsor={sponsor} />
      </div>
    );
  }
  return (
    <a className="slot slot-open" href={mailto(`${tier.name} sponsorship for ${event.name}`)}>
      <span className="slot-cta">Your logo here</span>
      <span className="slot-sub">
        Become {/^[AEIOU]/i.test(tier.name) ? "an" : "a"} {tier.name} sponsor
      </span>
    </a>
  );
}

export default function Sponsors() {
  const titleTier = tiers.find((t) => t.id === "title")!;
  const titleSponsor = titleTier.sponsors[0];

  return (
    <>
      {/* Poster headline: the event name, and the title sponsor's place under it. */}
      <section className="sp-hero" aria-labelledby="sp-title">
        <div className="wrap">
          <p className="eyebrow">For sponsors</p>
          <h1 id="sp-title" className="sr-only">
            {titleSponsor
              ? `${event.name}, presented by ${titleSponsor.name}`
              : `Sponsor ${event.name}`}
          </h1>

          <div className="sp-poster">
            <Wordmark />
            <div className="sp-presented">
              {/* Cropped to its measured ink bounds, like the wordmark above. */}
              <svg className="word-presented" viewBox="66 -714 6551 727" aria-hidden="true">
                <text x="0" y="0" letterSpacing="-30">
                  PRESENTED BY
                </text>
              </svg>
              {titleSponsor ? (
                <span className="sp-brand sp-brand-filled">
                  {/* eslint-disable-next-line @next/next/no-img-element -- mixed SVG/PNG logos */}
                  <img src={`/sponsors/${titleSponsor.logo}`} alt={titleSponsor.name} />
                </span>
              ) : (
                <a
                  className="sp-brand"
                  href={mailto(`Title sponsorship for ${event.name}`)}
                >
                  <span aria-hidden="true">Your brand</span>
                  <span className="sr-only">Become the title sponsor of {event.name}</span>
                </a>
              )}
            </div>
          </div>

          <p className="lede">
            {event.name} brings student developers and designers to <ThaparLink /> on{" "}
            {event.dateLabel} for a 24-hour hackathon, workshops and mentorship.
            Put your brand at the centre of the experience.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href={proposal.href} target="_blank" rel="noopener noreferrer">
              Open proposal <span className="sr-only">(PDF, opens in a new tab)</span>
              <span aria-hidden="true"> ↗</span>
            </a>
            <a className="btn btn-outline" href={proposal.href} download={proposal.filename}>
              Download PDF <span aria-hidden="true"> ↓</span>
            </a>
          </div>
          <p className="proposal-meta">Marketing proposal · {proposal.details}</p>
        </div>
      </section>

      <a href={mailto(`Sponsoring ${event.name}`)} className="band band-cyan">
        <span className="wrap band-inner">
          <span>Email us</span>
          <span className="band-meta">{event.sponsorEmail}</span>
          <span aria-hidden="true">→</span>
        </span>
      </a>

      <section className="section" id="tiers" aria-labelledby="tiers-title">
        <div className="wrap">
          <header className="tiers-head">
            <h2 id="tiers-title">Sponsors</h2>
            <p>Three tiers, open now.</p>
          </header>

          {tiers.map((tier, i) => {
            // The title tier has one sponsor; the others stay open for more.
            const open = tier.id === "title" ? tier.sponsors.length === 0 : true;
            return (
              <div key={tier.id} className={`tier tier-${tier.id}`}>
                <div className="tier-name">
                  <span className="tier-rank">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{tier.name}</h3>
                  <p className="tier-price">{tier.price}</p>
                  <p>{tier.blurb}</p>
                </div>
                <div className="tier-gets">
                  <p className="tier-gets-label">
                    What you get{i < tiers.length - 1 && ", plus everything in the tiers below"}
                  </p>
                  <ul className="tier-perks">
                    {tier.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                <ul className="tier-slots" aria-label={`${tier.name} sponsors`}>
                  {tier.sponsors.map((sponsor) => (
                    <li key={sponsor.name}>
                      <Slot tier={tier} sponsor={sponsor} />
                    </li>
                  ))}
                  {open && (
                    <li>
                      <Slot tier={tier} />
                    </li>
                  )}
                </ul>
                </div>
              </div>
            );
          })}
          <p className="prose">Deliverables are negotiable based on mutual agreement.</p>
        </div>
      </section>

      <section className="section audience-section" aria-labelledby="audience-title">
        <div className="wrap">
          <header className="tiers-head">
            <h2 id="audience-title">The audience</h2>
            <p>Figures from our marketing proposal.</p>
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
              <dd>{event.durationLabel}, in person, overnight, teams of 2 to 5</dd>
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
            <p>Previous speakers featured in the proposal, with their listed affiliations.</p>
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
            <p>Contact the team to discuss a package and agree on deliverables.</p>
            <a href={mailto(`Sponsoring ${event.name}`)}>{event.sponsorEmail}</a>
          </header>
          <div>
            <p className="big-copy">
              Makeathon is run by the {event.host}, a student community at <ThaparLink />.
            </p>
            <p className="prose">
              We bring together students who are passionate about technology, collaboration and
              problem solving. Explore the <a href={proposal.href} target="_blank" rel="noopener noreferrer">marketing proposal (PDF)</a>{" "}
              or visit <a href="https://mlsctiet.com" target="_blank" rel="noopener noreferrer">mlsctiet.com</a> to learn about the chapter.
            </p>
            <ul className="contact-grid">
              {contacts.map((contact) => (
                <li key={contact.name}>
                  <b>{contact.name}</b>
                  <span>{contact.role}</span>
                  <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

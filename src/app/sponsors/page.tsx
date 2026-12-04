import Image from "next/image";
import type { Metadata } from "next";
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
  ["GitHub", "github.svg", "https://github.com", "dark"],
  ["Postman", "postman.svg", "https://www.postman.com", "dark"],
  ["JetBrains", "jetbrains.svg", "https://www.jetbrains.com", "light"],
  ["MLH", "mlh.svg", "https://www.mlh.com", "dark"],
  ["Polygon", "polygon.webp", "https://polygon.technology", "dark"],
  ["Juspay", "juspay.svg", "https://juspay.in", "dark"],
  ["Paytm", "paytm.svg", "https://paytm.com", "dark"],
  ["Jio", "jio.svg", "https://www.jio.com", "light"],
  ["GeeksforGeeks", "geeksforgeeks.svg", "https://www.geeksforgeeks.org", "light"],
  ["CodeChef", "codechef.svg", "https://www.codechef.com", "light"],
  ["Coding Ninjas", "coding-ninjas.svg", "https://www.codingninjas.com", "dark"],
  ["Coding Blocks", "coding-blocks.png", "https://www.codingblocks.com", "dark"],
  ["Physics Wallah", "physics-wallah.svg", "https://www.pw.live", "dark"],
  ["Unstop", "unstop.svg", "https://unstop.com", "dark"],
  ["Coca-Cola", "coca-cola.svg", "https://www.coca-cola.com", "light"],
  ["Tim Hortons", "tim-hortons.svg", "https://www.timhortons.com", "light"],
] as const;

export default function Sponsors() {
  const contact = mailto(`Sponsoring ${event.name}`);
  return (
    <article className="game-room expo-room">
      <header className="expo-sky">
        <div className="wrap expo-banner">
          <div><h1>Sponsor arcade</h1><p>Meet the partners behind {event.name}.</p>
            <a href={contact}>Sponsor the event ↗</a></div>
          <Image src="/pixel/rooms/expo.png" width={360} height={116} alt="" unoptimized />
        </div>
      </header>
      <div className="wrap">
        <section aria-label="Current sponsors" className="booth-street">
          {currentSponsors.flatMap(({ tier, sponsors }) => sponsors.map(s => (
            <a className="expo-booth" key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">
              <span className="booth-sign">{tier}</span>
              <span className="booth-window"><Image src={s.logo} alt={s.name} width={170} height={62} unoptimized /></span>
              <span className="booth-counter" aria-hidden="true">{s.name} ↗</span>
            </a>
          )))}
        </section>
        <section className="expo-program">
          <header><h2>Inside Makeathon</h2><p>{event.host} brings student developers and designers to <ThaparLink />, {event.city}, on {event.dateLabel} for {event.durationLabel} of workshops, mentorship and overnight building in teams of 2 to 4.</p></header>
          <div><h3>The audience</h3><dl className="expo-stats">{audience.map(([value,label]) =>
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            <p>Across engineering, management and science at TIET.</p>
            <h3>Our social media community</h3>
            <ul className="expo-socials">{socialReach.map(s => <li key={s.id}><a href={s.href}>{s.name} · {s.reach} ↗</a></li>)}</ul>
          </div>
        </section>
        <section className="expo-archive"><h2>From past MLSC events</h2>
          <details open><summary>Past sponsors</summary>
            <ul className="archive-marks">{pastSponsors.map(([name,file,href,surface]) => <li key={name} data-surface={surface}><a href={href} target="_blank" rel="noreferrer"><Image src={`/sponsors/${file}`} alt={name} width={112} height={52} unoptimized /></a></li>)}</ul>
          </details>
          <details open><summary>Past speakers</summary>
            <ul className="archive-speakers">{pastSpeakers.map(([name,affiliation,photo]) => <li key={name}><Image src={`/speakers/${photo}`} alt="" width={64} height={64} /><div>{name}<small>{affiliation}</small></div></li>)}</ul>
          </details>
        </section>
        <p className="expo-contact" id="sponsorship-contacts">Sponsorship enquiries <a href={contact}>{event.sponsorEmail} ↗</a></p>
      </div>
    </article>
  );
}

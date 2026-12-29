import Image from "next/image";
import { currentSponsors } from "@/config/sponsors";

const shortTier: Record<string, string> = {
  "Official Event Partner": "Event Partner",
  "Power Sponsor": "Power Sponsor",
  "Associate Sponsors": "Associate",
  "Official Platform Sponsor": "Platform",
  "Official Hydration Partner": "Hydration",
  "Official Media Partner": "Media Partner",
};

// Compact dark-arcade strip displaying all confirmed 2027 partners directly on "/".
export function HomePartnersStrip() {
  const partners = currentSponsors.flatMap(({ tier, sponsors }) =>
    sponsors.map((s) => ({ ...s, tier, label: shortTier[tier] ?? tier })),
  );

  return (
    <div className="home-partners-strip">
      <div className="wrap">
        <div className="hp-partners-head">
          <div>
            <p className="prize-kicker">2027 OFFICIAL LINEUP</p>
            <h2>Official partners</h2>
          </div>
          <span className="hp-partners-count">
            {String(partners.length).padStart(2, "0")} CONFIRMED
          </span>
        </div>

        <ul className="hp-partners-grid" aria-label="Confirmed Makeathon 9.0 partners">
          {partners.map((p) => (
            <li key={p.name}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hp-partner-tile"
                title={`${p.name} — ${p.tier}`}
              >
                <span className="hp-partner-bay">
                  <Image
                    src={p.logo}
                    alt={p.name}
                    width={136}
                    height={44}
                    unoptimized
                  />
                </span>
                <span className="hp-partner-tier">{p.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { event } from "@/config/event";
import { proposal } from "@/config/sponsors";
import { mlhLinks } from "@/config/registration";
import { BrandLink } from "./BrandLink";
import { SocialLinks } from "./SocialLinks";
import { ThaparLink } from "./ThaparLink";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <BrandLink className="footer-brand" label={`${event.name} home`}>
              <Image src="/brand/mlsc-logo.png" alt="MLSC logo" width={30} height={26} />
              <span>{event.name}</span>
            </BrandLink>
            <p className="muted">
              Organised by the {event.host}.
              <br />
              <ThaparLink />, {event.city}.
            </p>
          </div>

          <div>
            <p className="footer-label">Questions and sponsorship</p>
            <a href={`mailto:${event.email}`}>{event.email}</a>
            <p>
              <a href={proposal.href} target="_blank" rel="noopener noreferrer">Sponsorship proposal (PDF)</a>
            </p>
            <p className="footer-label">Rules</p>
            <a href={mlhLinks.codeOfConduct} target="_blank" rel="noreferrer">
              MLH Code of Conduct
            </a>
          </div>

          <div>
            <p className="footer-label">Platform partner</p>
            {/* Devfolio verification looks for this logo with this exact alt text. */}
            <a href="https://devfolio.co" target="_blank" rel="noreferrer" className="devfolio-logo">
              <Image src="/brand/devfolio-white.png" alt="DEVFOLIO LOGO" width={124} height={26} />
            </a>
            <p>
              <Link href="/sponsors">Sponsor {event.name}</Link>
            </p>
          </div>
        </div>

        <SocialLinks className="socials-center" />
      </div>
    </footer>
  );
}

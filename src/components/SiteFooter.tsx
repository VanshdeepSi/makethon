import Image from "next/image";
import Link from "next/link";
import { event } from "@/config/event";
import { mlhLinks } from "@/config/registration";
import { SocialLinks } from "./SocialLinks";
import { ThaparLink } from "./ThaparLink";
import { Wordmark } from "./Wordmark";

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-mast">
          <Link href="/" aria-label={`${event.name} home`}><Wordmark /></Link>
          <a href="#top" className="return-top">Back to top ↑</a>
        </div>
        <div className="footer-columns">
          <div className="footer-host">
            <Image src="/brand/mlsc-logo.png" width={40} height={36} alt="" />
            <div>
              <strong>{event.host}</strong>
              <p><ThaparLink />, {event.city}.</p>
              <a className="chapter-site" href="https://mlsctiet.com">mlsctiet.com</a>
            </div>
          </div>
          <nav aria-label="Event information">
            <h2>Event info</h2>
            <Link href="/reach">Getting to campus</Link>
            <Link href="/#faq">Frequently asked questions</Link>
            <a href={mlhLinks.codeOfConduct} target="_blank" rel="noreferrer">MLH Code of Conduct ↗</a>
          </nav>
          <div>
            <h2>Get in touch</h2>
            <Link href="/contact">Contact us</Link>
            <a href={`mailto:${event.email}`}>{event.email}</a>
            <Link href="/sponsors">Sponsor Makeathon →</Link>
            <SocialLinks />
          </div>
        </div>
        <div className="footer-partners">
          <div><span>Platform partner</span><a href="https://devfolio.co" target="_blank" rel="noreferrer">
            <Image src="/brand/devfolio-white.png" alt="DEVFOLIO LOGO" width={104} height={22} />
          </a></div>
          <div><span>Official member event of</span><a href="https://www.mlh.com" target="_blank" rel="noreferrer">
            <Image src="/sponsors/mlh.svg" alt="Major League Hacking" width={70} height={29} />
          </a></div>
        </div>
      </div>
    </footer>
  );
}

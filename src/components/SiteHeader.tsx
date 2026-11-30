import Image from "next/image";
import Link from "next/link";
import { event } from "@/config/event";
import { BrandLink } from "./BrandLink";
import { MlhTrustBadge } from "./MlhTrustBadge";

export function SiteHeader() {
  return (
    <header className="header">
      <div className="wrap header-inner">
        <BrandLink className="brand" label={`${event.name} home`}>
          <Image src="/brand/mlsc-logo.png" alt="MLSC logo" width={30} height={26} priority />
          <span>{event.name}</span>
        </BrandLink>
        <nav aria-label="Main">
          <Link href="/#about">About</Link>
          <Link href="/#faq">FAQ</Link>
          <Link href="/tracks">Tracks</Link>
          <Link href="/prizes">Prizes</Link>
          <Link href="/sponsors">Sponsors</Link>
          <Link href="/reach">Reach</Link>
          <a href={event.devfolioUrl} target="_blank" rel="noopener noreferrer" className="btn btn-small btn-primary">
            Apply
          </a>
        </nav>
        <MlhTrustBadge />
      </div>
    </header>
  );
}

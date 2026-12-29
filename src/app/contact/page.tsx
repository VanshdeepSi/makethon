import type { Metadata } from "next";
import Image from "next/image";
import { event } from "@/config/event";
import { campus } from "@/config/reach";
import { ReachButton } from "@/components/ThaparLink";
import { MobileBackHome } from "@/components/arcade/MobileBackHome";

export const metadata: Metadata = {
  title: "Contact us",
  description: `Contact the organisers of ${event.name} at ${event.email} or find the venue in Patiala.`,
};

export default function Contact() {
  return (
    <article className="game-room contact-room">
      <div className="wrap">
        <MobileBackHome />
        <h1>Contact us</h1>
        <div className="contact-card">
          <section className="contact-inbox">
            <h2>Email the team</h2>
            <p>For questions about {event.name}, get in touch with the {event.host}.</p>
            <a href={`mailto:${event.email}`}>{event.email}</a>
          </section>
          <section className="contact-address">
            <Image src="/brand/mlsc-logo.png" alt="" width={68} height={59} style={{ height: "auto" }} />
            <h2>Campus address</h2>
            <address><strong>{campus.name}</strong><br />{campus.address}, India</address>
            <ReachButton />
          </section>
        </div>
      </div>
    </article>
  );
}

import type { Metadata, Viewport } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { event } from "@/config/event";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

// Space Grotesk is the typeface on mlsctiet.com.
const sans = Space_Grotesk({ variable: "--font-sans", subsets: ["latin"] });

const description = `${event.name} is the hackathon of the ${event.host}, in person at ${event.institute}, ${event.city}, on ${event.dateLabel}. Pre-register to hear when applications open.`;

export const metadata: Metadata = {
  metadataBase: new URL(event.siteUrl),
  title: { default: `${event.name} | ${event.host}`, template: `%s | ${event.name}` },
  description,
  openGraph: {
    title: event.name,
    description,
    type: "website",
    images: [{ url: "/photos/makeathon-8.jpg", width: 682, height: 1024, alt: "Makeathon 8 at Thapar Institute of Engineering and Technology" }],
  },
};

export const viewport: Viewport = { themeColor: "#080e12" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { event } from "@/config/event";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

// Space Grotesk is the typeface on mlsctiet.com.
const sans = localFont({ src: "./fonts/space-grotesk.woff2", variable: "--font-sans", weight: "300 700" });
const pixel = localFont({ src: "./fonts/pixel.woff2", variable: "--font-pixel", weight: "400" });

const description = `${event.name} is the hackathon of the ${event.host}, in person at ${event.institute}, ${event.city}, on ${event.dateLabel}. Applications are open on Devfolio.`;

export const metadata: Metadata = {
  metadataBase: new URL(event.siteUrl),
  title: { default: `${event.name} | ${event.host}`, template: `%s | ${event.name}` },
  description,
  openGraph: {
    title: event.name,
    description,
    type: "website",
    images: [{ url: "/pixel/devfolio-cover.png", width: 1280, height: 720, alt: "Makeathon 9.0, 30–31 January 2027 at TIET Patiala" }],
  },
};

export const viewport: Viewport = { themeColor: "#101733" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${pixel.variable}`}>
      <body id="top">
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

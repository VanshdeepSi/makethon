import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./arcade.css";
import "./rooms.css";
import "./portal.css";
import "./upgrades.css";
import "./refinements.css";
import { event } from "@/config/event";
import { SiteShell } from "@/components/arcade/SiteShell";

// A grid-drawn text face pairs with the event’s block lettering.
const sans = localFont({ src: "./fonts/vt323.ttf", variable: "--font-sans", weight: "400" });
const pixel = localFont({ src: "./fonts/pixel.woff2", variable: "--font-pixel", weight: "400" });
// The pixel face has no ₹, so this one-glyph font supplies it on the same grid.
const rupee = localFont({
  src: "./fonts/pixel-rupee.ttf",
  variable: "--font-rupee",
  weight: "400",
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});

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

export const viewport: Viewport = { themeColor: "#090d21" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      data-scroll-behavior="smooth"
      lang="en"
      className={`${sans.variable} ${pixel.variable} ${rupee.variable}`}
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/loader/desk-desktop-poster.webp"
          media="(orientation: landscape)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/loader/desk-mobile-poster.webp"
          media="(orientation: portrait)"
          fetchPriority="high"
        />
      </head>
      <body id="top">
        <a href="#main" className="skip">
          Skip to content
        </a>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}

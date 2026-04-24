import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import type { ReactNode } from "react";

import "./globals.css";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "AURELIA PRIVATE JOURNEYS",
    template: "%s | AURELIA PRIVATE JOURNEYS",
  },
  description:
    "Bespoke luxury travel shaped around private residences, rare access, and editorially composed itineraries.",
  metadataBase: new URL("https://aureliaprivatejourneys.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "AURELIA PRIVATE JOURNEYS",
    description:
      "Cinematic, discreet, and deeply tailored travel for design-conscious global travellers.",
    siteName: "AURELIA PRIVATE JOURNEYS",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Aurelia Private Journeys",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AURELIA PRIVATE JOURNEYS",
    description:
      "Cinematic, discreet, and deeply tailored travel for design-conscious global travellers.",
    images: ["/twitter-image"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4ede2" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0b09" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html className={`${display.variable} ${sans.variable}`} lang="en">
      <body>{children}</body>
    </html>
  );
}

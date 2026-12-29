import type { Metadata } from "next";
import { Fragment_Mono } from "next/font/google";
import "./globals.css";

/*
 * Type system (deliberately lesser-known, asymmetric letterforms):
 * - Boska (Fontshare / Indian Type Foundry) — high-contrast display serif
 *   with sharp wedge serifs and asymmetric terminals; variable 200–900,
 *   roman + true italic.
 * - Amulya (Fontshare) — elegant text sans pairing with Boska;
 *   static 300/400/500/700.
 * Both are served by Fontshare's CSS API per the ITF Free Font License —
 * no font files are copied, subset or redistributed by this project.
 * - Fragment Mono (Google Fonts) — mono for eyebrow labels and facts.
 */
const fragmentMono = Fragment_Mono({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-fragment-mono",
  display: "swap",
});

// Two separate requests: Fontshare's CSS API only honours the first
// f[] family per URL, so a combined Boska+Amulya URL silently drops one.
const FONTSHARE_CSS = [
  "https://api.fontshare.com/v2/css?f[]=boska@1,2&display=swap",
  "https://api.fontshare.com/v2/css?f[]=amulya@300,400,500,700&display=swap",
];

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"
  ),
  title: "KOPILI — Hosted Stays & Slow Journeys in Northeast India",
  description:
    "Kopili is a concept boutique-stay and slow-travel site for Assam, Meghalaya and Arunachal Pradesh — hosted stays, river journeys and a table set by the season. Designed and built by Homson as a portfolio piece.",
  openGraph: {
    title: "KOPILI — Hosted Stays & Slow Journeys in Northeast India",
    description:
      "Small hosted stays, slow river and hill journeys, and a table set by the season — Assam, Meghalaya, Arunachal Pradesh.",
    type: "website",
    images: [
      {
        url: "/images/hero-dawn.webp",
        width: 2048,
        height: 1152,
        alt: "Dawn over a misty river and layered hills in Northeast India, a small boat on the water and a warm lodge verandah on the right",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KOPILI — Hosted Stays & Slow Journeys in Northeast India",
    description:
      "Small hosted stays, slow river and hill journeys, and a table set by the season — Assam, Meghalaya, Arunachal Pradesh.",
    images: ["/images/hero-dawn.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="preconnect"
          href="https://cdn.fontshare.com"
          crossOrigin="anonymous"
        />
        {FONTSHARE_CSS.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      <body className={fragmentMono.variable}>{children}</body>
    </html>
  );
}

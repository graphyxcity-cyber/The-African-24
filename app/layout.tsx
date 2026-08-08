import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import SiteLoader from "./components/SiteLoader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://the-african-24.graphyxcity.chatgpt.site"),
  title: {
    default: "The African 24 | 24-Hour African Running Record Journey",
    template: "%s | The African 24",
  },
  description: "Follow The African 24: a South African ultra-running campaign preparing for a 24-hour continental record attempt on 1 December 2027, powered by Men's Healing Miles NPC.",
  applicationName: "The African 24",
  authors: [{ name: "Men's Healing Miles NPC", url: "https://menshealingmiles.com" }],
  creator: "Men's Healing Miles NPC",
  publisher: "Men's Healing Miles NPC",
  keywords: [
    "The African 24",
    "24-hour running record",
    "African ultramarathon",
    "ultra running South Africa",
    "men's mental wellness",
    "Men's Healing Miles",
    "endurance running campaign",
    "December 2027 running event",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "/",
    siteName: "The African 24",
    title: "The African 24 | 24-Hour African Running Record Journey",
    description: "Follow the road to a 24-hour continental running record attempt on 1 December 2027.",
    images: [{ url: "/hero.png", width: 1600, height: 1067, alt: "The African 24 ultra-running campaign" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The African 24 | Running Louder Than Their Silence",
    description: "Follow the road to a 24-hour continental running record attempt on 1 December 2027.",
    images: ["/hero.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "sports",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://the-african-24.graphyxcity.chatgpt.site/#website",
        url: "https://the-african-24.graphyxcity.chatgpt.site/",
        name: "The African 24",
        description: "The official website of The African 24 running record journey.",
        inLanguage: "en-ZA",
        publisher: { "@id": "https://the-african-24.graphyxcity.chatgpt.site/#organisation" },
      },
      {
        "@type": "NGO",
        "@id": "https://the-african-24.graphyxcity.chatgpt.site/#organisation",
        name: "Men's Healing Miles NPC",
        url: "https://menshealingmiles.com",
        email: "info@menshealingmiles.com",
        telephone: "+27 73 413 0491",
        areaServed: "Africa",
      },
      {
        "@type": "SportsEvent",
        "@id": "https://the-african-24.graphyxcity.chatgpt.site/#event",
        name: "The African 24 - 24-Hour Continental Running Record Attempt",
        description: "A 24-hour continental running record attempt and public campaign for men's mental wellness.",
        startDate: "2027-12-01",
        eventStatus: "https://schema.org/EventScheduled",
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        sport: "Ultrarunning",
        organizer: { "@id": "https://the-african-24.graphyxcity.chatgpt.site/#organisation" },
        url: "https://the-african-24.graphyxcity.chatgpt.site/",
        image: "https://the-african-24.graphyxcity.chatgpt.site/hero.png",
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SiteLoader />
        {children}
      </body>
    </html>
  );
}

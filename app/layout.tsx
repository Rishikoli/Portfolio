import type { Metadata } from "next";
import {
  Barlow_Condensed,
  Instrument_Serif,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";

const barlowCondensed = Barlow_Condensed({
  weight: ["600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-condensed",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-mono-code",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Rishikesh Koli — Software Engineer | Explorer's Blueprint",
  description:
    "2026 B.Tech CSBS graduate & MRSAC Technical Intern building Full Stack systems, Cloud/DevOps pipelines, and AI/ML solutions (Apache Kafka, OpenVINO INT8, FastAPI, React).",
  keywords: [
    "Rishikesh Koli",
    "Software Engineer",
    "Full Stack Developer",
    "AI ML Engineer",
    "Cloud DevOps",
    "Available Immediately",
    "B.Tech CSBS 2026",
    "OpenVINO INT8",
    "FastAPI",
    "Apache Kafka",
  ],
  authors: [{ name: "Rishikesh Koli" }],
  openGraph: {
    title: "Rishikesh Koli — Software Engineer | Explorer's Blueprint",
    description:
      "Full Stack Development | Cloud | DevOps | AI/ML · B.Tech CSBS '26 (Available Immediately) · MRSAC Technical Intern · NASA Space Apps Winner.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rishikesh Koli — Software Engineer | Explorer's Blueprint",
    description:
      "Every great system begins with an unexplored idea. Explore Rishikesh Koli's engineering blueprints, projects, and resume.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-motion="tactile"
      className={`${barlowCondensed.variable} ${instrumentSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}

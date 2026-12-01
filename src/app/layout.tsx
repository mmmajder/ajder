import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Instrument_Sans } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AnalyticsConsent } from "@/components/analytics-consent";
import { SiteDock } from "@/components/site-dock";
import { profile } from "@/content/profile";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const instrument = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-mono", display: "swap" });

const socialImage = {
  url: "/ajder-social.jpg",
  width: 1200,
  height: 630,
  alt: "AJDER dragon mark and wordmark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "AJDER", template: "%s - AJDER" },
  description: "Milan Ajder builds software, researches AI-assisted development, and documents professional side quests.",
  keywords: ["Milan Ajder", "Software Engineer", "AI-assisted software development", "developer productivity research", "Novi Sad", "Serbia"],
  authors: [{ name: profile.name }],
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    type: "website", locale: "en_US", siteName: "AJDER",
    title: "AJDER",
    description: "Software, research, and professional side quests by Milan Ajder.",
    images: [{ ...socialImage, type: "image/jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AJDER",
    description: "Software, research, and professional side quests by Milan Ajder.",
    images: [socialImage],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef2f0" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0e0d" },
  ],
};

const themeScript = `
  try {
    const stored = localStorage.getItem("ajder-theme");
    const theme = stored === "light" || stored === "dark"
      ? stored
      : (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  } catch (_) {}
`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  homeLocation: { "@type": "Place", name: profile.location },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Faculty of Technical Sciences, University of Novi Sad" },
  sameAs: [profile.links.github, profile.links.linkedin],
  knowsAbout: profile.interests,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${instrument.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <SiteDock />
        <AnalyticsConsent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}

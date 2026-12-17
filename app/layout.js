import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/lib/content";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const SITE_URL = "https://khamiso.dev";
const TITLE = "Hussein Khamis, Full-Stack Developer";
const DESCRIPTION =
  "Full-stack developer from Beirut. I build web, mobile and desktop software for real businesses, from the database to the last pixel.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Hussein Khamis",
    title: TITLE,
    description: DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport = {
  themeColor: "#0a0b0a",
};

// schema.org Person for Google.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Full-Stack Developer",
  url: SITE_URL,
  email: site.email,
  image: `${SITE_URL}/hussein-portrait.webp`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Beirut",
    addressCountry: "LB",
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Haigazian University" },
  knowsAbout: ["Laravel", "React", "Next.js", "React Native", "PostgreSQL", "Supabase"],
  sameAs: [site.github, site.linkedin, "https://www.instagram.com/khamiso.dev"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${geistMono.variable}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}

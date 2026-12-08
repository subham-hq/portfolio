import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { bio, links, person, SITE_URL } from "@/content/site";
import { fontVariables } from "@/lib/fonts";
import { THEME_COLOR } from "@/lib/theme";
import "./globals.css";

const title = `${person.name} — ${person.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: title,
    template: `%s — ${person.name}`,
  },
  description: bio.metaDescription,
  applicationName: person.name,
  authors: [{ name: person.name, url: SITE_URL }],
  creator: person.name,
  keywords: [
    "Subham Bhattacharya",
    "backend engineer",
    "software engineer",
    "Python",
    "FastAPI",
    "Flask",
    "PostgreSQL",
    "Celery",
    "open source",
    "energieleser",
    "BITS Pilani",
  ],
  openGraph: {
    type: "profile",
    siteName: person.name,
    title,
    description: bio.ogDescription,
    url: SITE_URL,
    locale: "en_IN",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: person.name }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: bio.ogDescription,
    creator: "@subhamhq",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  // One colour per system scheme. When the visitor overrides the system with
  // the toggle, lib/theme.ts rewrites both tags to the chosen colour.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLOR.light },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLOR.dark },
  ],
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before first paint. Applies a stored theme choice, if there is one;
 * otherwise it does nothing and the stylesheet follows the system setting.
 * Wrapped because localStorage throws in some privacy modes.
 */
const themeInit = `(function(){try{var t=localStorage.getItem("theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  url: SITE_URL,
  image: `${SITE_URL}/portrait-400.jpg`,
  email: person.email,
  jobTitle: person.position,
  description: bio.short,
  worksFor: {
    "@type": "Organization",
    name: person.companyLegal,
    alternateName: person.company,
    url: person.companyUrl,
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: person.locality,
    addressRegion: person.region,
    addressCountry: "IN",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Birla Institute of Technology and Science, Pilani",
    },
  ],
  knowsAbout: [
    "Backend engineering",
    "Python",
    "REST APIs",
    "PostgreSQL",
    "Distributed task queues",
    "Payment reconciliation",
    "Multi-tenant architecture",
    "Open-source software",
  ],
  knowsLanguage: ["Bengali", "English", "Hindi"],
  sameAs: [links.github, links.linkedin, links.x, links.youtube],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={fontVariables}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-fg focus:px-3 focus:py-2 focus:text-sm focus:text-bg"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

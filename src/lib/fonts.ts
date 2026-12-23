import { Inter } from "next/font/google";

/**
 * One family for all text. Inter is built for screens, has true tabular
 * figures for dates and numbers, and stays neutral at every size. That suits a
 * site whose job is to be read, not looked at.
 *
 * Self-hosted by next/font at build time: no request to a font CDN and no
 * layout shift. This is the one build-time network dependency in the project.
 * If Google Fonts is unreachable the build fails loudly rather than shipping a
 * fallback-rendered site.
 *
 * Identifiers in running text use the platform's monospace font (--font-mono in
 * globals.css). They are a few words per page, too few for a second download.
 */
export const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const fontVariables = inter.variable;

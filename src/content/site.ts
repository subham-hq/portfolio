/**
 * Single source of truth for identity and copy.
 *
 * Every visitor-facing string on the site is in this file or its siblings
 * (records.ts, projects.ts, open-source.ts). Nothing is hard-coded into a
 * component, so updating the site never means editing JSX.
 */

import { mergedCount, mergedProjectNames, spell } from "./open-source";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "https://subhambhattacharya.com";

export const person = {
  name: "Subham Bhattacharya",
  shortName: "Subham",
  role: "Backend Engineer",
  /** The job, as it reads on the résumé. */
  position: "Software Engineer",
  company: "energieleser",
  companyLegal: "nineti GmbH",
  companyUrl: "https://energieleser.de",
  /**
   * City-level on purpose. A street address on a public page is a privacy
   * problem and tells a reader nothing a city does not — the résumé uses the
   * same form.
   */
  location: "Mohali, Punjab",
  locality: "Mohali",
  region: "Punjab",
  country: "India",
  utcOffset: "UTC+05:30",
  email: "hello@subhambhattacharya.com",
} as const;

export const links = {
  github: "https://github.com/subham-hq",
  linkedin: "https://www.linkedin.com/in/subham-bh/",
  x: "https://x.com/subhamhq",
  youtube: "https://www.youtube.com/@subham.bhattacharya",
  email: `mailto:${person.email}`,
  resume: "/subham-bhattacharya-resume.pdf",
  cal: "https://cal.com/subhambhattacharya/intro",
  /** This site's own repository. */
  source: "https://github.com/subham-hq/portfolio",
} as const;

/**
 * Addresses published on specific pages. Everything else renders
 * `person.email`, so that is the one to change if the general address moves.
 */
export const emails = {
  /** Privacy page only — data access and deletion requests. */
  privacy: "privacy@subhambhattacharya.com",
  /** Terms page only — questions about the terms themselves. */
  legal: "legal@subhambhattacharya.com",
} as const;

export const githubUser = "subham-hq";

/**
 * The résumé PDF in /public. To update it, replace the file (same name, so
 * every link already shared keeps working), regenerate the preview image, and
 * bump `updated`. The file size shown on /resume is read at build time.
 */
export const resume = {
  href: links.resume,
  /** What a download is saved as — a recruiter's Downloads folder is full of
   *  files called resume.pdf. */
  filename: "Subham_Bhattacharya_Resume.pdf",
  /** Page one, rendered to an image: a PDF cannot be framed under this CSP,
   *  and mobile browsers render framed PDFs poorly anyway. */
  preview: "/resume-preview.webp",
  previewWidth: 960,
  previewHeight: 1358,
  updated: "2026-12",
  pages: 1,
  format: "A4",
} as const;

/* ──────────────────────────────────────────────────────────────────── bio ── */

export const bio = {
  /** The one sentence at the top of the home page. */
  headline: "I build backend systems that stay correct as they grow.",

  lede:
    "Software Engineer at energieleser (nineti GmbH), working remotely from Mohali, " +
    "India, with the team in Stuttgart. I work mostly in Python, on the parts that have " +
    "to hold when something goes wrong: APIs, data models, background jobs, payment " +
    `integrations, and the checks that prove them. Upstream, my fixes are merged in ` +
    `${mergedProjectNames}.`,

  short:
    "Subham Bhattacharya is a backend engineer working in Python and a Software Engineer " +
    "at energieleser (nineti GmbH), where he builds the meter-compatibility chatbot, the " +
    "operations dashboard's finance integrations and the product configurator. His fixes " +
    `are merged in ${mergedProjectNames}, and he studies Computer Science at BITS Pilani.`,

  long: [
    "I'm Subham Bhattacharya, a backend engineer working mainly in Python, and a Software " +
      "Engineer at energieleser (nineti GmbH), which makes smart readers for electricity, " +
      "gas, water and heat meters. I work remotely with the Stuttgart team from Mohali, " +
      "across three live codebases: the bilingual chatbot that tells a customer which " +
      "product reads their meter, the operations dashboard behind support and accounting, " +
      "and the product configurator in the shop.",
    "The work I like best is the kind where being almost right is expensive. A finance " +
      "sync that drops one record in a thousand looks fine until the books do not close, " +
      "so the PayPal sync I built checks itself: every 30-day window against PayPal's own " +
      "count, every closing balance against the previous one plus the net. A support reply " +
      "that goes out without anyone reading it has to be safe by construction, so it only " +
      "goes out when every meter and photo in it has been checked.",
    "I measure before and after. When I retrained the water-meter photo classifier, the " +
      "number that mattered was not accuracy alone but how often the chat would show a " +
      "customer a Buy button for the wrong product: 17 times in 194 unseen photos before, " +
      "once after. Matching changes are replayed against logged customer questions before " +
      "they merge, so I know which answers moved and why.",
    "Open source is where I learned to work inside code I did not write, to someone " +
      "else's standard. My merged fixes include a Celery chord bug that marked successful " +
      "tasks as failed, a TLS option in OpenTelemetry's Prometheus exporter whose " +
      "safe-looking value turned certificate checks off, and a Strawberry GraphQL " +
      "pagination bug that bypassed the page-size limit — published as a security " +
      "advisory with a remediation credit.",
    "Alongside the job I study Computer Science at BITS Pilani, concentrating on " +
      "computing systems: C, memory, operating systems and networks. The fundamentals keep " +
      "paying off in Python — knowing what an operation costs, and what the runtime is " +
      "doing underneath, is most of what separates a quick fix from a correct one.",
    "Before software, I was Managing Director of a manufacturing business in Kolkata, " +
      "where I ran operations: production, quality, procurement, inventory and distribution.",
  ],

  /* Written for crawlers and link previews rather than for a reader, so they
     lead with the hardest verifiable facts — the job and merged upstream work. */
  metaDescription:
    "Subham Bhattacharya — backend engineer working in Python, Software Engineer at " +
    `energieleser (nineti GmbH). Merged contributions to ${mergedProjectNames}. ` +
    "Computer Science at BITS Pilani.",

  ogDescription:
    "Backend engineer working in Python. Software Engineer at energieleser, with " +
    `${spell(mergedCount)} merged pull requests in ${mergedProjectNames}.`,
} as const;

/** How I work — the three principles on /about. */
export const approach = {
  heading: "Almost right is the expensive kind of wrong.",
  items: [
    {
      title: "Failure modes before features",
      body:
        "I map what breaks a system, what happens when it does, and whether it breaks " +
        "loudly, before I write the happy path. The expensive failure is the quiet one — " +
        "a sync that drops one record in a thousand looks fine until the books do not close.",
    },
    {
      title: "Measured, before and after",
      body:
        "Changes to matching, data or a model are replayed against logged production " +
        "inputs before they merge, with the numbers in the pull request. The review can " +
        "then be about the decision rather than about whether it works.",
    },
    {
      title: "Written to be read",
      body:
        "Every system has a second reader, usually a later version of me. Small pull " +
        "requests, tests that fail when a rule breaks, and honest documentation are part " +
        "of the engineering, not paperwork filed after it.",
    },
  ],
} as const;

/** The "Now" list on /about. A stale entry here is worse than an empty one —
 *  it tells a reader the site was abandoned. Review it monthly. */
export const now = {
  updated: "2026-12",
  entries: [
    {
      key: "At work",
      label: "Finance integrations",
      detail: "PayPal sync, card import and one reconciled Accounting page",
    },
    {
      key: "Last merged",
      label: "Strawberry GraphQL #4646",
      detail: "Relay page-size bypass · advisory GHSA-6qmf-pw9w-hgj4",
    },
    {
      key: "In review",
      label: "Celery · SQLAlchemy · Litestar",
      detail: "Nested-chord errbacks · TextualSelect mappings · mock repositories",
    },
    {
      key: "Studying",
      label: "pg-lab",
      detail: "PostgreSQL 18 — MVCC, isolation levels, EXPLAIN ANALYZE",
    },
    {
      key: "Learning",
      label: "CS50 AI with Python",
      detail: "Search, optimisation, learning — in progress",
    },
  ],
} as const;

/* ──────────────────────────────────────────────────────────────────── nav ── */

/** The header. The résumé has its own button beside these, and Contact sits
 *  in the footer and at the end of the home page. */
export const nav = [
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/open-source", label: "Open source" },
  { href: "/about", label: "About" },
] as const;

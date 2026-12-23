/**
 * Experience, education, credentials, and skills.
 *
 * Text may use `code` and **bold**; see Inline in components/primitives.tsx.
 * Points lead with a bold phrase that says what was done, so a list can be
 * skimmed, and the rest of the point is the evidence.
 */

import {
  mergedCount,
  mergedProjectCount,
  mergedProjectNames,
  openCount,
  spell,
} from "./open-source";

export interface HighlightGroup {
  heading: string;
  points: string[];
}

export interface TimelineEntry {
  id: string;
  start: string;
  end: string | "present";
  title: string;
  org: string;
  /** "work" renders in full on /experience; "earlier" renders compactly. */
  kind: "work" | "earlier" | "education";
  location?: string;
  /** One to three sentences: what the place is and what the role covers. */
  summary?: string;
  /** Two to four points, each a lead phrase and the evidence for it. */
  points: string[];
  /** The long form, grouped. Only for roles with enough to group. */
  highlights?: HighlightGroup[];
  /** Tools used in the role. */
  stack?: string[];
}

export const timeline: TimelineEntry[] = [
  {
    id: "energieleser",
    start: "2026-10",
    end: "present",
    title: "Software Engineer",
    org: "energieleser (nineti GmbH)",
    kind: "work",
    location: "Remote · Stuttgart, Germany",
    summary:
      "The company makes smart readers for electricity, gas, water and heat meters. I work " +
      "across three live codebases: the bilingual (German and English) meter-compatibility " +
      "chatbot and its admin site, the operations dashboard behind support and accounting, " +
      "and the product configurator. I also handle deploys, production config and log " +
      "analysis on AWS Lightsail. I merged 32 pull requests in the first six weeks.",
    points: [
      "**Built the dashboard’s read-only PayPal sync** and a live Accounting page for PayPal, bank and card. The sync checks itself: every 30-day window against PayPal’s own count, every closing balance against the previous one plus the net.",
      "**Connected the support inbox to the chatbot.** Meters in customer emails and WhatsApp messages are checked automatically, and a reply goes out in one tap only when it is safe to. Versioned checks and a one-send lock stop stale or duplicate replies.",
      "**Shipped an FAQ that answers without AI:** 1,094 answers from the documentation, every quote checked by script. Wrong direct answers fell from 17 of 52 to none in an 850-message audit, and “not found” from 77% to 9%.",
      "**Retrained the water-meter photo classifier** with a reed-meter class. On 194 unseen photos, accuracy rose from 74.2% to 89.7% and wrong-product Buy buttons fell from 17 to 1.",
    ],
    highlights: [
      {
        heading: "Compatibility chatbot and admin site",
        points: [
          "**Retrained the water-meter photo classifier,** a CNN, with a third class, so customers with reed meters are offered the right product. I labelled all 1,207 water photos in the log with two independent AI labellers and a judge, checked them against admin reviews, chose settings by cross-validation, and averaged each photo over four rotations with calibrated scores. Confident wrong answers fell from 32 to 4 on the 194 unseen photos.",
          "**Shipped the new model behind a switch,** with the previous one as fallback. Before merging I fixed a model-export memory problem, replayed production photos through the server, smoke-tested every route, and matched answers on amd64 and arm64 in Docker.",
          "**Shipped an FAQ that answers without AI:** 1,094 German and English answers from the full documentation, each quote checked by script against its page and conflicts settled by a fixed rule. An audit with 850 test messages, written by agents that never saw the FAQ, found 17 of 52 direct answers wrong; nine matching rules brought that to none.",
          "**Grew the knowledge base** using 472 documentation pages, 64 shop pages and 575 community threads. “Not found” fell from 77% to 9% on 685 test questions, and regression runs of up to 180,065 cases lost no direct answer.",
          "**Built a generator that merges per-meter Tasmota scripts** into one script for two or three meters: pins, renumbered lines, formula references and unique names. It is tested against Tasmota’s rules on all 480,636 ordered pairs and triples of the 78 published scripts, and an impossible combination gets an explanation, not a failing script.",
          "**Built an Analytics page** that ships the whole chat history as one compact JSON file (about 240 KB gzipped) and draws every chart in the browser. Clicking a chart filters the page, filters live in the URL for sharing, and every chart has a table view and CSV export.",
          "**Made photo checks fail loudly:** traced failures through production logs, surfaced the real reason in the admin log, decoded damaged images tolerantly, and made the water check say it is unavailable instead of quietly answering “no”.",
        ],
      },
      {
        heading: "Support inbox automation",
        points: [
          "**Connected the support inbox to the chatbot.** When a customer emails or messages about a meter, a background job sends the meters and photos that the dashboard’s AI extracted to a new chatbot endpoint behind its own API key, without the customer’s email or phone number, and feeds the checked results into the draft reply.",
          "**Limited one-tap replies to drafts that are safe to send unread:** a confident draft, links only to company sites, no prices or discounts, every meter and photo checked. Anything else goes to a person, with the reason. Checks are versioned, so a reply written before a correction is never sent, and no conversation is answered twice.",
          "**Enabled it in production,** then added one-reply-at-a-time sending and assignee sync with the dashboard. Each new rule has a test that fails when the rule is broken.",
        ],
      },
      {
        heading: "Finance integrations",
        points: [
          "**Built a read-only PayPal backend** that fetches every transaction, balance and dispute: new transactions every 15 minutes, and three years of history in 30-day windows, with amounts in cents on the Berlin booking date. Each window is compared with PayPal’s own count and re-read if short, each closing balance must equal the previous one plus the net, and a window that keeps failing is listed as a gap instead of blocking the sync. It is covered by 39 new tests.",
          "**Matched payments to orders** by transaction ID, then order number, then by email, amount and date only when exactly one order fits. An API with filters, sorting and CSV export serves it all behind a new read-only finance capability.",
          "**Built the Accounting page** for PayPal, the bank account and the company card: KPIs against the previous period, money per month, the daily balance, a reconciliation against PayPal’s running balance, and disputes with deadlines. It works in English and German, in light and dark, and on phones. Its figures matched independent sums over the raw records.",
          "**Added a card-statement importer** for an export with no official specification. It detects the header row, separator, encoding and number formats, never adds a record twice, and can undo an upload.",
        ],
      },
      {
        heading: "Product configurator",
        points: [
          "**Added a one-click Shopify cart** that adds every recommended product, mapped to the shop’s sets so the shop total equals the configurator’s. Sample carts in the live shop matched it exactly.",
          "**Cut the first load from 114.8 to 72.2 KB gzipped** by lazy-loading the explainer and self-hosting the fonts. I also fixed the embed collapsing to 0 px on the shop page, and set up my own deploy access to ship both releases.",
          "**Traced a Safari blank screen** to the browser’s page translation swapping text behind React, reproduced it in Chromium with a simulated translator, and fixed it with a German and English switch. Every string is in one file, with tests that fail on any missing or untranslated text.",
        ],
      },
    ],
    stack: [
      "Node.js",
      "React",
      "TypeScript",
      "SQLite",
      "Python",
      "Docker",
      "AWS Lightsail",
      "nginx",
      "PM2",
    ],
  },
  {
    id: "oss",
    start: "2026-08",
    end: "present",
    title: "Open-source contributor",
    org: mergedProjectNames,
    kind: "work",
    summary:
      `${spell(mergedCount, true)} pull requests merged into ${spell(mergedProjectCount)} widely ` +
      `used Python projects, each reviewed by core maintainers, with ${spell(openCount)} ` +
      "more in review.",
    points: [
      "**Celery:** fixed two chord bugs I reported. Chords raised `TypeError` on link options, and in a chain ending in a chord the worker marked a successful task `FAILURE` (released in 5.7.0). A failure in a chord nested in another chord’s header ran the errback zero to three times and often left the outer chord `PENDING` forever; it now fails the outer chord with one errback call.",
      "**OpenTelemetry:** closed a TLS verification bypass in the Prometheus remote-write exporter, and made dependency checks report invalid library versions as conflicts instead of crashing, so 49 of 50 instrumentations load where 26 did.",
      "**Strawberry GraphQL:** fixed `ListConnection` returning every item for `last: 0`, which bypassed the page-size limit. Credited as remediation developer on security advisory GHSA-6qmf-pw9w-hgj4.",
      "**Litestar:** multipart part-limit violations now return 413, not 400, with regression tests and a breaking-change note.",
    ],
  },
  {
    id: "sih",
    start: "2026-09",
    end: "2026-09",
    title: "Team lead, Postmark",
    org: "Smart India Hackathon 2026, problem statement SIH26106",
    kind: "work",
    points: [
      "**Led a team of six** across backend, security and DevOps, ML, frontend and the pitch. We were selected to build email threat detection with geolocation and forensic intelligence.",
      "**Owned the backend:** FastAPI with async handlers, the PostgreSQL schema and data-access layer, and the test and Git workflow the team shipped against.",
    ],
    stack: ["FastAPI", "PostgreSQL", "asyncio"],
  },
  {
    id: "manufacturing",
    start: "2022-09",
    end: "2026-10",
    title: "Managing Director",
    org: "Manufacturing business",
    kind: "earlier",
    location: "Kolkata, West Bengal",
    summary:
      "Managing Director of a manufacturing business in Kolkata, running its operations: " +
      "production, quality, procurement, inventory and distribution.",
    points: [
      "Ran operations end to end: production, quality, procurement, inventory and distribution. Replaced a manual register with digital purchase-order tracking.",
    ],
  },
  {
    id: "bits",
    start: "2026-03",
    end: "2030-03",
    title: "BSc (Hons), Computer Science",
    org: "Birla Institute of Technology and Science, Pilani",
    kind: "education",
    location: "Online",
    points: [
      "Concentration in computing systems and systems programming.",
      "Coursework so far: Introduction to Computing Systems (C, pointers, memory), Discrete Mathematics, Linear Algebra and Optimisation.",
      "Ahead: operating systems, TCP/IP and client–server architecture, then multi-core and GPGPU programming.",
    ],
  },
  {
    id: "school",
    start: "2018",
    end: "2020",
    title: "Higher Secondary, Computer Science",
    org: "Bishnupur High School",
    kind: "education",
    points: [],
  },
];

export const workHistory = timeline.filter((e) => e.kind === "work");
export const earlierHistory = timeline.filter((e) => e.kind === "earlier");
export const educationHistory = timeline.filter((e) => e.kind === "education");
export const currentRole = timeline.find((e) => e.id === "energieleser")!;

/** Before-and-after numbers from the current role. Each is a change measured
 *  on a fixed test set. */
export const impact = [
  {
    label: "Photo classifier accuracy",
    detail: "194 unseen water-meter photos, after adding a reed-meter class",
    before: "74.2%",
    after: "89.7%",
  },
  {
    label: "Wrong-product Buy buttons",
    detail: "The same 194 photos",
    before: "17",
    after: "1",
  },
  {
    label: "Questions answered “not found”",
    detail: "685 test questions, after growing the knowledge base",
    before: "77%",
    after: "9%",
  },
  {
    label: "Wrong direct FAQ answers",
    detail: "850-message audit, written by agents that never saw the FAQ",
    before: "17 of 52",
    after: "0",
  },
] as const;

/* ────────────────────────────────────────────────────── academic record ── */

export const academicRecord = {
  programme: "BSc (Hons) Computer Science",
  institution: "Birla Institute of Technology and Science, Pilani",
  mode: "Digital Learning Division, online",
  span: "Mar 2026 – Mar 2030",
  gpa: "10.00 / 10.00",
  gpaScope: "CGPA",
  /** The issuing document, linked beside the grade so it can be checked. */
  gradeSheet:
    "https://reports.bitspilani-digital.edu.in/documents/870cf6d27b894e18b1e5f170fc9c01af",
} as const;

/* ───────────────────────────────────────────────────────── credentials ──── */

export interface Course {
  title: string;
  grade: string;
  url: string;
}

export interface Credential {
  title: string;
  issuer: string;
  /** "2026-08", or "2025-12" with `until` for a series. */
  issued: string;
  until?: string;
  /** Public verification link. Some issuers give an ID and no public URL;
   *  the ID is shown instead. */
  url?: string;
  credentialId?: string;
  /** The certificates in a series, each with its own grade and link. */
  courses?: Course[];
}

export const credentials: Credential[] = [
  {
    title: "Inclusive Open Source Community Orientation (LFC102)",
    issuer: "The Linux Foundation",
    issued: "2026-08",
    credentialId: "LF-i2mlam8vod",
  },
  {
    title: "Python for Everybody, 4 of 5 courses",
    issuer: "University of Michigan · Coursera",
    issued: "2025-12",
    until: "2026-01",
    courses: [
      {
        title: "Programming for Everybody (Getting Started with Python)",
        grade: "99.99%",
        url: "https://coursera.org/share/fb31ceb9795c03e531a532bc2f4acfca",
      },
      {
        title: "Python Data Structures",
        grade: "99.19%",
        url: "https://coursera.org/share/e39d0c93c0e418ce5fed5972db467d58",
      },
      {
        title: "Using Python to Access Web Data",
        grade: "98.76%",
        url: "https://coursera.org/share/03f1637f8d472a890005abf8e7f4c13a",
      },
      {
        title: "Using Databases with Python",
        grade: "97.88%",
        url: "https://coursera.org/share/59cd4c3af69f94bb055c6b2e8018eb31",
      },
    ],
  },
  {
    title: "Python (Basic)",
    issuer: "HackerRank",
    issued: "2025-12",
    url: "https://www.hackerrank.com/certificates/7828adacf80c",
  },
  {
    title: "CS50x: Introduction to Computer Science",
    issuer: "Harvard University · edX",
    issued: "2025",
    url: "https://certificates.cs50.io/c523d8dd-575d-4ed8-bd5f-24a4c990067f.pdf?size=letter",
  },
];

/** Recognition that is not coursework. Each one links to where it can be checked. */
export interface Recognition {
  title: string;
  by: string;
  /** A short reference a reader can search for: an advisory ID, a problem statement. */
  ref?: string;
  date: string;
  detail: string;
  url?: string;
}

export const recognition: Recognition[] = [
  {
    title: "Security advisory credit",
    by: "Strawberry GraphQL",
    ref: "GHSA-6qmf-pw9w-hgj4",
    date: "2026-12",
    detail:
      "Credited as remediation developer for the `last: 0` fix, a page-size limit bypass in " +
      "relay `ListConnection` (Low, CVSS 3.7), released in 0.343.1.",
    url: "https://github.com/strawberry-graphql/strawberry/security/advisories/GHSA-6qmf-pw9w-hgj4",
  },
  {
    title: "Selected for Smart India Hackathon 2026",
    by: "Postmark",
    ref: "SIH26106",
    date: "2026-09",
    detail:
      "Team lead of six, building email threat detection with geolocation and forensic " +
      "intelligence.",
    url: "/projects/postmark",
  },
];

/* ────────────────────────────────────────────────────────────── skills ──── */

/**
 * One list per area, each ordered from what I know best to what I use with the
 * documentation open. The page says so, so keep the order honest.
 */
export const skills: { area: string; items: string[] }[] = [
  {
    area: "Languages",
    items: ["Python", "SQL", "TypeScript", "JavaScript", "C", "HTML", "CSS"],
  },
  {
    area: "Backend",
    items: [
      "REST API design",
      "HTTP semantics",
      "Flask",
      "FastAPI",
      "Node.js",
      "PostgreSQL",
      "SQLite",
      "SQLAlchemy 2",
      "Alembic",
      "data modelling",
      "indexing",
      "row locking",
      "idempotency",
      "multi-tenant architecture",
      "session auth",
      "RBAC",
      "CSRF protection",
      "background jobs",
      "webhooks",
      "payment APIs",
      "reconciliation",
      "service-to-service API keys",
      "ASGI",
      "WSGI",
      "gunicorn",
      "Jinja2",
    ],
  },
  {
    area: "Async and concurrency",
    items: [
      "asyncio",
      "httpx",
      "Celery (chains, groups, chords)",
      "bounded concurrency",
      "worker pools",
      "retries with backoff and jitter",
      "timeouts",
      "cancellation",
      "per-host rate limiting",
      "Redis-backed integration tests",
    ],
  },
  {
    area: "Machine learning",
    items: [
      "Held-out evaluation",
      "audit sets",
      "safe rollout with a fallback model",
      "human-in-the-loop safeguards",
      "CNN image classification",
      "cross-validation",
      "calibration",
      "test-time augmentation",
      "LLM-assisted labelling",
      "vision API integration",
    ],
  },
  {
    area: "Typing, testing and quality",
    items: [
      "`mypy --strict`",
      "Protocols",
      "structural typing",
      "pytest",
      "regression testing",
      "generics",
      "dataclasses",
      "decorators",
      "generators",
      "context managers",
      "mutation testing",
      "log-replay testing",
      "coverage gates",
      "CI",
      "ruff",
      "ESLint",
      "code review",
      "Vitest",
      "automated browser testing",
    ],
  },
  {
    area: "Infrastructure",
    items: [
      "Git",
      "GitHub Actions",
      "Linux",
      "Bash",
      "Cloudflare (Pages, Workers, DNS)",
      "Docker",
      "AWS Lightsail",
      "nginx",
      "PM2",
      "Render Blueprints",
      "Resend with DKIM and SPF",
      "uv",
    ],
  },
  {
    area: "Web and frontend",
    items: [
      "React",
      "Content-Security-Policy",
      "i18n",
      "Next.js",
      "Vite",
      "Tailwind CSS",
      "Framer Motion",
      "Zod",
      "GraphQL",
      "Shopify",
    ],
  },
  {
    area: "Computer science",
    items: [
      "Data structures",
      "algorithms",
      "graph search",
      "memory management",
      "discrete mathematics",
      "linear algebra",
      "operating systems",
      "TCP/IP",
      "client–server architecture",
    ],
  },
];

export const languages = [
  { name: "English", level: "Native / full professional" },
  { name: "Bengali", level: "Native" },
  { name: "Hindi", level: "Professional working" },
] as const;

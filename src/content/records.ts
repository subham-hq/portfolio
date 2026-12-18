/**
 * Experience, education, credentials, and skills.
 *
 * Roles before software (`kind: "earlier"`) are kept and honestly dated, but
 * every page renders them as a single line: they are background, not the
 * argument.
 */

import {
  mergedCount,
  mergedProjectCount,
  mergedProjectNames,
  openCount,
  spell,
  upstream,
} from "./open-source";

export interface HighlightGroup {
  heading: string;
  /** One line for the index — what this area of the job is. */
  gist: string;
  points: string[];
}

export interface TimelineEntry {
  id: string;
  start: string;
  end: string | "present";
  title: string;
  org: string;
  orgUrl?: string;
  /** "work" renders in full on /experience; "earlier" renders compactly. */
  kind: "work" | "earlier" | "education";
  location?: string;
  /** One or two sentences: what the place is and what the role covers. */
  summary?: string;
  /** Two to five lines. What you are accountable for, with the evidence. */
  points: string[];
  /** The long form, grouped — only for roles with enough to group. */
  highlights?: HighlightGroup[];
  tags?: string[];
}

export const timeline: TimelineEntry[] = [
  {
    id: "energieleser",
    start: "2026-10",
    end: "present",
    title: "Software Engineer",
    org: "energieleser (nineti GmbH)",
    orgUrl: "https://energieleser.de",
    kind: "work",
    location: "Remote · Stuttgart, Germany",
    summary:
      "Smart readers for electricity, gas, water and heat meters. I work across three live " +
      "codebases — the bilingual (German/English) meter-compatibility chatbot and its admin " +
      "site, the operations dashboard behind support and accounting, and the product " +
      "configurator — plus deploys, production config and log analysis on AWS Lightsail.",
    points: [
      "Built the dashboard's read-only PayPal sync and a live Accounting page for PayPal, bank and card. The sync checks itself: every 30-day window against PayPal's own count, every closing balance against the previous one plus the net.",
      "Connected the support inbox to the chatbot. Meters in customer emails and WhatsApp messages are checked automatically, and a reply goes out in one tap only when it is safe to; versioned checks and a one-send lock stop stale or duplicate replies.",
      "Shipped an FAQ that answers without AI: 1,094 answers from the documentation, every quote checked by script. Wrong direct answers fell from 17 of 52 to none in an 850-message audit, and “not found” from 77% to 9%.",
      "Retrained the water-meter photo classifier with a reed-meter class. On 194 unseen photos, accuracy rose from 74.2% to 89.7% and wrong-product Buy buttons fell from 17 to 1.",
      "Merged 32 pull requests in the first six weeks across the compatibility chatbot and its admin site (Node.js, React, SQLite), the product configurator (React, TypeScript) and the operations dashboard.",
    ],
    highlights: [
      {
        heading: "Compatibility chatbot and admin site",
        gist: "A retrained photo classifier, an FAQ that answers without AI, multi-meter scripts, analytics",
        points: [
          "Retrained the water-meter photo classifier (CNN) with a third class, so customers with reed meters are offered the right product. Labelled all 1,207 water photos in the log with two independent AI labellers and a judge, checked against admin reviews; chose settings by cross-validation; averaged each photo over four rotations, with calibrated scores. On 194 unseen photos, right answers rose from 74.2% to 89.7%, confident wrong answers fell from 32 to 4, and wrong-product Buy buttons from 17 to 1.",
          "Shipped the new model behind a switch with the previous one as fallback. Before merge: fixed a model-export memory problem, replayed production photos through the server, smoke-tested every route, and matched answers on amd64 and arm64 in Docker.",
          "Shipped an FAQ that answers without AI: 1,094 German and English answers from the full documentation, each quote script-checked against its page, conflicts settled by a fixed rule. An audit with 850 test messages written by agents that never saw the FAQ found 17 of 52 direct answers wrong; nine matching rules brought that to none.",
          "Grew the knowledge base from 472 documentation pages, 64 shop pages and 575 community threads: “not found” fell from 77% to 9% on 685 test questions, and regression runs of up to 180,065 cases lost no direct answer.",
          "Built a generator that merges per-meter Tasmota scripts into one script for two or three meters — pins, renumbered lines, formula references, unique names — tested against Tasmota's rules on all 480,636 ordered pairs and triples of the 78 published scripts. An impossible combination gets an explanation, not a failing script.",
          "Built an Analytics page that ships the whole chat history as one compact JSON (about 240 KB gzipped) and draws every chart in the browser: clicking a chart filters the page, filters live in the URL for sharing, and every chart has a table view and CSV export.",
          "Made photo checks fail loudly: traced failures through production logs, surfaced the real reason in the admin log, decoded damaged images tolerantly, and made the water check say it is unavailable instead of quietly answering “no”.",
        ],
      },
      {
        heading: "Support inbox automation",
        gist: "Customer emails checked automatically; one-tap replies only when they are safe to send",
        points: [
          "When a customer emails or messages about a meter, a background job sends the meters and photos the dashboard's AI extracted to a new chatbot endpoint behind its own API key — without the customer's email or phone number — and feeds the checked results into the draft reply.",
          "Replies go out in one tap only when they are safe to send unread: a confident draft, links only to company sites, no prices or discounts, every meter and photo checked. Anything else goes to a person, with the reason. Checks are versioned, so a reply written before a correction is never sent, and no conversation is answered twice.",
          "Enabled it in production and followed up with one-reply-at-a-time sending and assignee sync with the dashboard; each new rule has a test that fails when the rule is broken.",
        ],
      },
      {
        heading: "Finance integrations",
        gist: "A PayPal sync that checks itself, a reconciled Accounting page, card-statement import",
        points: [
          "Built a read-only PayPal backend that fetches every transaction, balance and dispute: new transactions every 15 minutes and three years of history in 30-day windows, amounts in cents on the Berlin booking date. Each window is compared with PayPal's own count and re-read if short, each closing balance must equal the previous one plus the net, and a window that keeps failing is listed as a gap instead of blocking the sync. 39 new tests; merged.",
          "Matched payments to orders by transaction ID, then order number, then email, amount and date only when exactly one order fits — and served it all through an API with filters, sorting and CSV export behind a new read-only finance capability.",
          "Built the Accounting page for PayPal, the bank account and the company card: KPIs against the previous period, money per month, the daily balance, a reconciliation against PayPal's running balance, and disputes with deadlines — in English and German, light and dark, on phones. Its figures matched independent sums over the raw records.",
          "Added a card-statement importer for an export with no official specification: it detects the header row, separator, encoding and number formats, never adds a record twice, and can undo an upload.",
        ],
      },
      {
        heading: "Product configurator",
        gist: "A one-click shop cart, a 37% lighter first load, and a Safari blank screen traced and fixed",
        points: [
          "Added a one-click Shopify cart that adds every recommended product, mapped to the shop's sets so the shop total equals the configurator's; sample carts in the live shop matched it exactly.",
          "Fixed the embed collapsing to 0 px on the shop page, cut the first load from 114.8 to 72.2 KB gzipped by lazy-loading the explainer and self-hosting the fonts, and set up my own deploy access to ship both releases.",
          "Traced a Safari blank screen to the browser's page translation swapping text behind React, reproduced it in Chromium with a simulated translator, and fixed it with a German/English switch — every string in one file, with tests that fail on any missing or untranslated text.",
        ],
      },
    ],
    tags: [
      "Node.js",
      "React",
      "TypeScript",
      "SQLite",
      "Python",
      "CNN",
      "REST APIs",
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
    org: upstream
      .filter((p) => p.contributions.some((c) => c.state === "merged"))
      .map((p) => p.name)
      .join(" · "),
    kind: "work",
    summary:
      `${spell(mergedCount, true)} pull requests merged into ${spell(mergedProjectCount)} widely ` +
      `used Python projects — ${mergedProjectNames} — each reviewed by core maintainers, ` +
      `with ${spell(openCount)} more in review.`,
    points: [
      "Celery: fixed two chord bugs I reported. Chords raised TypeError on link options, and in a chain ending in a chord the worker marked a successful task FAILURE (released in 5.7.0). A failure in a chord nested in another chord's header ran the errback 0 to 3 times and often left the outer chord PENDING forever; it now fails the outer chord with one errback call.",
      "OpenTelemetry: closed a TLS verification bypass in the Prometheus remote-write exporter, and made instrumentation dependency checks report invalid library versions as conflicts instead of crashing — 49 of 50 instrumentations now load where 26 did.",
      "Strawberry GraphQL: fixed ListConnection returning every item for last: 0, bypassing the page-size limit; credited as remediation developer on security advisory GHSA-6qmf-pw9w-hgj4.",
      "Litestar: multipart part-limit violations now return 413, not 400, with regression tests and a breaking-change note.",
    ],
    tags: [
      "Python",
      "Celery",
      "TLS",
      "GraphQL",
      "HTTP semantics",
      "pytest",
      "Code review",
    ],
  },
  {
    id: "sih",
    start: "2026-09",
    end: "2026-09",
    title: "Team lead — Smart India Hackathon 2026",
    org: "Postmark · problem statement SIH26106",
    kind: "work",
    points: [
      "Selected to build email threat detection with geolocation and forensic intelligence; led six engineers across backend, security and DevOps, ML, frontend and the pitch.",
      "Owned the backend architecture — FastAPI with async handlers, the PostgreSQL schema and data-access layer — and the test and git workflow the team shipped against.",
    ],
    tags: ["FastAPI", "PostgreSQL", "asyncio", "Team lead"],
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
      "CGPA 10.00 / 10.00.",
      "Concentration in computing systems and systems programming.",
      "Coursework so far: Introduction to Computing Systems (C, pointers, memory), Discrete Mathematics, Linear Algebra and Optimisation.",
      "Ahead: operating systems, TCP/IP and client–server architecture, then multi-core and GPGPU programming.",
    ],
    tags: [
      "Computing Systems",
      "Discrete Mathematics",
      "Linear Algebra",
      "Operating Systems",
      "Networks",
    ],
  },
  {
    id: "school",
    start: "2018",
    end: "2020",
    title: "Higher Secondary, Computer Science",
    org: "Bishnupur High School",
    kind: "education",
    points: ["First contact with programming."],
  },
];

export const workHistory = timeline.filter((e) => e.kind === "work");
export const earlierHistory = timeline.filter((e) => e.kind === "earlier");
export const educationHistory = timeline.filter((e) => e.kind === "education");
export const currentRole = timeline.find((e) => e.id === "energieleser")!;

/**
 * Before-and-after numbers from the current role, for the index. Each one is a
 * measured change on a fixed test set, not an estimate.
 */
export const impact = [
  {
    before: "74.2%",
    after: "89.7%",
    label: "photo classifier accuracy",
    detail: "194 unseen water-meter photos, after retraining with a reed-meter class",
  },
  {
    before: "17",
    after: "1",
    label: "wrong-product Buy buttons",
    detail: "on the same 194 photos — the number customers actually see",
  },
  {
    before: "77%",
    after: "9%",
    label: "questions answered “not found”",
    detail: "685 test questions, after growing the knowledge base",
  },
  {
    before: "17 of 52",
    after: "0",
    label: "wrong direct FAQ answers",
    detail: "850-message audit written by agents that never saw the FAQ",
  },
] as const;

/* ────────────────────────────────────────────────────── academic record ── */

/**
 * A grade is only worth publishing if a reader can check it, which is why
 * `gradeSheet` is not optional here. "10.00 GPA" with no link is a claim;
 * "10.00 GPA" beside the issuing document is a fact.
 */
export const academicRecord = {
  programme: "BSc (Hons) Computer Science",
  institution: "Birla Institute of Technology and Science, Pilani",
  mode: "Digital Learning Division · online",
  span: "Mar 2026 – Mar 2030",
  gpa: "10.00 / 10.00",
  gpaScope: "CGPA",
  gradeSheet:
    "https://reports.bitspilani-digital.edu.in/documents/870cf6d27b894e18b1e5f170fc9c01af",
  coursework: [
    "Introduction to Computing Systems — C, pointers, memory",
    "Discrete Mathematics",
    "Linear Algebra & Optimisation",
  ],
} as const;

/* ───────────────────────────────────────────────────────── credentials ──── */

export interface Credential {
  title: string;
  issuer: string;
  issued: string;
  grade?: string;
  /**
   * Public verification link. Optional, because some issuers hand you a
   * credential ID and no public URL — and inventing a link that 404s is a
   * worse failure than showing the ID and letting a reviewer verify it their
   * own way. Where `url` is absent, `credentialId` renders instead.
   */
  url?: string;
  credentialId?: string;
  covers: string[];
}

export const credentials: Credential[] = [
  {
    title: "Inclusive Open Source Community Orientation (LFC102)",
    issuer: "The Linux Foundation",
    issued: "2026-08",
    credentialId: "LF-i2mlam8vod",
    covers: ["Open source", "Community norms", "Contribution etiquette", "Code review"],
  },
  {
    title: "CS50x: Introduction to Computer Science",
    issuer: "Harvard University · edX",
    issued: "2025",
    url: "https://certificates.cs50.io/c523d8dd-575d-4ed8-bd5f-24a4c990067f.pdf?size=letter",
    covers: ["C", "Memory", "Data Structures", "Algorithms", "SQL", "Python"],
  },
  {
    title: "Using Databases with Python",
    issuer: "University of Michigan · Coursera",
    issued: "2026-01",
    grade: "97.88%",
    url: "https://coursera.org/share/59cd4c3af69f94bb055c6b2e8018eb31",
    covers: ["SQL", "Data modelling", "Relational design", "SQLite"],
  },
  {
    title: "Using Python to Access Web Data",
    issuer: "University of Michigan · Coursera",
    issued: "2025-12",
    grade: "98.76%",
    url: "https://coursera.org/share/03f1637f8d472a890005abf8e7f4c13a",
    covers: ["HTTP", "Regex", "JSON", "XML", "REST APIs"],
  },
  {
    title: "Python Data Structures",
    issuer: "University of Michigan · Coursera",
    issued: "2025-12",
    grade: "99.19%",
    url: "https://coursera.org/share/e39d0c93c0e418ce5fed5972db467d58",
    covers: ["Lists", "Dictionaries", "Tuples", "File handling"],
  },
  {
    title: "Programming for Everybody (Getting Started with Python)",
    issuer: "University of Michigan · Coursera",
    issued: "2025-12",
    grade: "99.99%",
    url: "https://coursera.org/share/fb31ceb9795c03e531a532bc2f4acfca",
    covers: ["Python syntax", "Control flow", "Functions"],
  },
  {
    title: "Python (Basic)",
    issuer: "HackerRank",
    issued: "2025-12",
    url: "https://www.hackerrank.com/certificates/7828adacf80c",
    covers: ["Python", "Problem solving"],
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
      "Credited as remediation developer for the last: 0 fix — a page-size limit bypass in " +
      "relay ListConnection (Low, CVSS 3.7), released in 0.343.1.",
    url: "https://github.com/strawberry-graphql/strawberry/security/advisories/GHSA-6qmf-pw9w-hgj4",
  },
  {
    title: "Smart India Hackathon 2026 — team selected",
    by: "Postmark · team lead",
    ref: "SIH26106",
    date: "2026-09",
    detail:
      "Selected as team lead of six to build email threat detection with geolocation and " +
      "forensic intelligence.",
    url: "/projects/postmark",
  },
];

/* ────────────────────────────────────────────────────────────── skills ──── */

export type Depth = "working" | "proficient" | "core";

export interface SkillGroup {
  group: string;
  note: string;
  items: { name: string; depth: Depth }[];
}

/**
 * Depth is declared, not implied by a progress bar. Percentage bars on a skills
 * page are unfalsifiable and every reviewer knows it. These three levels mean:
 *
 *   core       — you can defend design decisions in it under questioning
 *   proficient — you can build unaided, and know where you're weak
 *   working    — you can read it and get things done with the docs open
 */
export const skills: SkillGroup[] = [
  {
    group: "Languages",
    note: "Ordered by what I would want to be interviewed in.",
    items: [
      { name: "Python", depth: "core" },
      { name: "SQL", depth: "proficient" },
      { name: "TypeScript", depth: "proficient" },
      { name: "JavaScript", depth: "proficient" },
      { name: "C", depth: "proficient" },
      { name: "HTML / CSS", depth: "working" },
    ],
  },
  {
    group: "Backend",
    note: "Where most of my time goes — in production and upstream.",
    items: [
      { name: "REST API design", depth: "core" },
      { name: "HTTP semantics", depth: "core" },
      { name: "Flask", depth: "core" },
      { name: "FastAPI", depth: "proficient" },
      { name: "Node.js", depth: "proficient" },
      { name: "PostgreSQL", depth: "proficient" },
      { name: "SQLite", depth: "proficient" },
      { name: "SQLAlchemy 2 & Alembic", depth: "proficient" },
      { name: "Data modelling & indexing", depth: "proficient" },
      { name: "Row locking & idempotency", depth: "proficient" },
      { name: "Multi-tenant architecture", depth: "proficient" },
      { name: "Session auth, RBAC & CSRF", depth: "proficient" },
      { name: "Background jobs & webhooks", depth: "proficient" },
      { name: "Payment APIs & reconciliation", depth: "proficient" },
      { name: "Service-to-service API keys", depth: "proficient" },
      { name: "CSV import & export", depth: "proficient" },
      { name: "ASGI / WSGI & gunicorn", depth: "working" },
      { name: "Jinja2", depth: "working" },
    ],
  },
  {
    group: "Async & concurrency",
    note: "site-auditor, Celery upstream, and production jobs.",
    items: [
      { name: "asyncio", depth: "proficient" },
      { name: "httpx", depth: "proficient" },
      { name: "Celery — chains, groups, chords", depth: "proficient" },
      { name: "Bounded concurrency & worker pools", depth: "proficient" },
      { name: "Retries, backoff & jitter", depth: "proficient" },
      { name: "Timeouts & cancellation", depth: "proficient" },
      { name: "Per-host rate limiting", depth: "proficient" },
      { name: "Redis-backed integration tests", depth: "working" },
      { name: "robots.txt compliance", depth: "working" },
    ],
  },
  {
    group: "Machine learning",
    note: "Applied in production, with the evaluation to back it.",
    items: [
      { name: "Held-out evaluation & audit sets", depth: "proficient" },
      { name: "Safe rollout with model fallback", depth: "proficient" },
      { name: "Human-in-the-loop safeguards", depth: "proficient" },
      { name: "CNN image classification", depth: "working" },
      { name: "Cross-validation & calibration", depth: "working" },
      { name: "Test-time augmentation", depth: "working" },
      { name: "LLM-assisted labelling", depth: "working" },
      { name: "Vision API integration", depth: "working" },
    ],
  },
  {
    group: "Typing, testing & quality",
    note: "The things that decide whether code survives contact with a second reader.",
    items: [
      { name: "mypy --strict", depth: "core" },
      { name: "Protocols & structural typing", depth: "core" },
      { name: "pytest & regression testing", depth: "core" },
      { name: "Generics & dataclasses", depth: "proficient" },
      { name: "Decorators, generators & context managers", depth: "proficient" },
      { name: "Mutation & log-replay testing", depth: "proficient" },
      { name: "Coverage gates & CI", depth: "proficient" },
      { name: "ruff / ESLint", depth: "proficient" },
      { name: "Code review", depth: "proficient" },
      { name: "Vitest", depth: "working" },
      { name: "Automated browser testing", depth: "working" },
    ],
  },
  {
    group: "Infrastructure",
    note: "Enough to ship and operate what I build, without claiming to be an SRE.",
    items: [
      { name: "Git / GitHub", depth: "proficient" },
      { name: "GitHub Actions", depth: "proficient" },
      { name: "Linux & Bash", depth: "proficient" },
      { name: "Cloudflare Pages, Workers & DNS", depth: "proficient" },
      { name: "Docker", depth: "working" },
      { name: "AWS Lightsail", depth: "working" },
      { name: "nginx & PM2", depth: "working" },
      { name: "SSH deploys", depth: "working" },
      { name: "Render (IaC Blueprints)", depth: "working" },
      { name: "Resend, DKIM & SPF", depth: "working" },
      { name: "uv", depth: "working" },
    ],
  },
  {
    group: "Web & frontend",
    note: "React and TypeScript in production — enough to own a feature end to end.",
    items: [
      { name: "React", depth: "proficient" },
      { name: "Content-Security-Policy", depth: "proficient" },
      { name: "i18n", depth: "proficient" },
      { name: "Next.js", depth: "working" },
      { name: "Vite", depth: "working" },
      { name: "Tailwind CSS", depth: "working" },
      { name: "Framer Motion", depth: "working" },
      { name: "Zod", depth: "working" },
      { name: "GraphQL", depth: "working" },
      { name: "Shopify", depth: "working" },
    ],
  },
  {
    group: "Computer science",
    note: "Formalised through BITS Pilani, applied in practice repositories.",
    items: [
      { name: "Data structures", depth: "proficient" },
      { name: "Algorithms & graph search", depth: "proficient" },
      { name: "Memory management", depth: "proficient" },
      { name: "Discrete mathematics", depth: "working" },
      { name: "Linear algebra", depth: "working" },
      { name: "Operating systems", depth: "working" },
      { name: "TCP/IP & client–server", depth: "working" },
    ],
  },
];

export const languages = [
  { name: "English", level: "Native / full professional" },
  { name: "Bengali", level: "Native" },
  { name: "Hindi", level: "Professional working" },
] as const;

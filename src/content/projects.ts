/**
 * Project data.
 *
 *   "system"  something I designed and made trade-offs in. It gets a case study.
 *   "study"   deliberate practice. It is listed and links straight to its code.
 *
 * Move a repository from "study" to "system" once the case study can be written
 * in full. Work for an employer is not here; it is on /experience.
 *
 * Text may use `code` and **bold**; see Inline in components/primitives.tsx.
 */

export type ProjectKind = "system" | "study";

export type ProjectStatus = "shipped" | "submitted" | "active" | "archived";

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  shipped: "Shipped",
  submitted: "Hackathon submission",
  active: "In progress",
  archived: "Archived",
};

export interface CaseStudySection {
  heading: string;
  body: string[];
}

export interface ProjectVideo {
  /** YouTube id: the part after `v=` or `youtu.be/`, not the whole URL. */
  id: string;
  title: string;
}

export interface ProjectScreenshot {
  /** Files in /public, one per theme, at the same size. */
  light: string;
  dark: string;
  width: number;
  height: number;
  /** What the screen shows, for a reader who cannot see it. */
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  name: string;
  kind: ProjectKind;
  /** One or two sentences. Appears in listings and link previews. */
  summary: string;
  /** Two or three sentences. Appears at the top of the case study. */
  overview: string;
  year: string;
  status: ProjectStatus;
  /** Shown after the status, e.g. a version. */
  statusNote?: string;
  stack: string[];
  /** A running deployment. Rendered as "Live". */
  live?: string;
  /** The public repository, if there is one. Rendered as "Source". */
  repo?: string;
  /** Anything else worth a button: a release, a demo. */
  links?: { label: string; href: string }[];
  /** One line under the buttons: what to expect of the live app, or why there
   *  is no public repository. */
  note?: string;
  screenshot?: ProjectScreenshot;
  /** A click-to-load player on the case study page. */
  video?: ProjectVideo;
  featured: boolean;
  /** Empty for study repositories. */
  sections: CaseStudySection[];
  /** Short, checkable facts. Rendered as spec rows. */
  facts?: { key: string; value: string }[];
}

export const projects: Project[] = [
  {
    slug: "orderflow",
    name: "OrderFlow",
    kind: "system",
    summary:
      "Multi-tenant B2B ordering SaaS, rebuilt from a CS50 project into a tested, deployed product.",
    overview:
      "A supplier publishes a private catalogue and invites business clients by email. " +
      "Clients order through their own portal, and the supplier’s team approves, rejects " +
      "or fulfils each order, with GST worked out on every line and a full audit trail. " +
      "Version 2.0 is a ground-up rebuild of my CS50x final project: Flask 3 over a " +
      "service layer, SQLAlchemy 2 and Alembic on PostgreSQL 17, and 1,987 tests.",
    year: "2026",
    status: "shipped",
    statusNote: "v2.0",
    stack: [
      "Python 3.12",
      "Flask 3",
      "SQLAlchemy 2",
      "Alembic",
      "PostgreSQL 17",
      "pytest",
      "GitHub Actions",
      "Render",
      "Resend",
    ],
    live: "https://orderflow.subhambhattacharya.com",
    repo: "https://github.com/subham-hq/orderflow",
    links: [
      {
        label: "v2.0 release",
        href: "https://github.com/subham-hq/orderflow/releases/tag/v2.0",
      },
      { label: "CS50x demo", href: "https://youtu.be/xvPRFuExpm0" },
    ],
    note: "The live app runs on a free instance that sleeps when idle, so the first load can take a minute.",
    screenshot: {
      light: "/orderflow-order-light.webp",
      dark: "/orderflow-order-dark.webp",
      width: 1408,
      height: 1151,
      alt: "The supplier’s view of an order in OrderFlow: four products with quantity, unit price, GST and amount, a total of ₹37,849.09, the client’s details, and a history showing who placed, approved and fulfilled the order, and when.",
      caption:
        "An order in v2.0, with GST on every line and a history of who did what. Demo data.",
    },
    featured: true,
    facts: [
      {
        key: "Tenancy",
        value:
          "Company-scoped lookups on every query: another company’s IDs return 404, never 403",
      },
      {
        key: "Order states",
        value:
          "A server-side state machine; every move is row-locked and logged, and a rejection needs a reason",
      },
      {
        key: "Checkout",
        value:
          "Idempotent: a one-time key plus a unique constraint, so a double click is one order",
      },
      { key: "Order numbers", value: "Per company, taken under `SELECT … FOR UPDATE`" },
      {
        key: "Money",
        value: "Integer paise, GST in basis points, `Decimal` half-up rounding",
      },
      {
        key: "Sessions",
        value: "A per-user auth version, so a password change signs out every device",
      },
      { key: "Tests", value: "1,987 at 97.7% coverage, on SQLite and PostgreSQL 17" },
      {
        key: "CI",
        value:
          "ruff, a 90% coverage gate, and Alembic upgrade, drift, downgrade and re-upgrade",
      },
      {
        key: "Deploy",
        value:
          "Render Blueprint: a web service and managed PostgreSQL on a private network",
      },
    ],
    sections: [
      {
        heading: "Problem",
        body: [
          "A single-tenant order tool is straightforward. The moment more than one " +
            "company shares a deployment, every query becomes a place where one customer " +
            "could read another’s data. For a product like this, one leak is enough to " +
            "end it.",
          "The second problem is the order itself. An order moves through states, only " +
            "some moves are legal, and each one has to happen exactly once, including when " +
            "a client double-clicks, two admins act at the same moment, or a catalogue " +
            "price changes after the invoice went out.",
        ],
      },
      {
        heading: "From CS50 project to v2.0",
        body: [
          "OrderFlow started as my CS50x final project: one 1,986-line Flask file on the " +
            "CS50 SQL library, with 23 templates. An audit logged 119 issues, each " +
            "independently confirmed. v1.0.1 fixed the four high-severity ones; v2.0 is a " +
            "ground-up rebuild in 149 commits, merged through a reviewed pull request.",
          "Rechecked against all 119 findings, the rebuild had fixed 94 and made 5 " +
            "obsolete, and the other 20 have been fixed since. A security review, an " +
            "end-to-end bug hunt and two code reviews then found 55 more issues, none " +
            "critical or high: 52 fixed with regression tests, 3 accepted with reasons.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "A Flask 3 app factory with blueprints over a service layer: 43 modules, about " +
            "7,900 lines of Python, 63 routes and 73 templates on a hand-written CSS design " +
            "system. Pages work without JavaScript.",
          "Tenancy is enforced at the data-access boundary rather than in the templates. " +
            "Every query goes through company-scoped lookups, so another company’s ID " +
            "returns 404, not 403, which would confirm the record exists. Tests that run " +
            "with two companies hold that guarantee.",
          "The order lifecycle is a server-side state machine: each change runs under a " +
            "row lock and is written to a timeline. Per-company order numbers are taken " +
            "under `SELECT … FOR UPDATE`. Checkout is idempotent, with a one-time key and a " +
            "unique constraint, so a double click never creates two orders. Lines snapshot " +
            "price and GST rate, so a catalogue edit never alters an invoice.",
          "Money is integer paise, with per-line GST in basis points and `Decimal` half-up " +
            "rounding. The float price conversion it replaced stored 65,624 of 1,000,000 " +
            "prices a paisa wrong; the new one stores every price exactly.",
        ],
      },
      {
        heading: "Accounts and security",
        body: [
          "Signed, single-use, expiring tokens are tied to a per-user auth version, which " +
            "also signs a user out on every device after a password change, reset or " +
            "suspension. Only failed sign-ins count toward the limit, per account and IP, so " +
            "a stranger cannot lock a real user out.",
          "A strict Content-Security-Policy with no inline code, HSTS, SameSite cookies, " +
            "CSRF protection on every form, clickjacking and open-redirect protection, and " +
            "emailed tokens redacted from logs. The app does not start in production " +
            "without real secrets.",
        ],
      },
      {
        heading: "Trade-offs",
        body: [
          "**Server-rendered Jinja, not an API plus a SPA.** The system has no second " +
            "client, so a JSON API would have been an interface built for an imaginary " +
            "consumer. Adding one later is a smaller job than maintaining one that nothing " +
            "calls.",
          "**SQLite locally, PostgreSQL 17 in production.** The whole test suite runs on " +
            "both in CI, so a difference between them cannot hide. Migrations run before " +
            "gunicorn starts, and CI checks upgrade, drift, downgrade and re-upgrade.",
          "**Row-scoped tenancy, not a database per tenant.** Simpler to operate and " +
            "adequate at this size. Schema-per-tenant is the next step if a customer ever " +
            "requires physical separation.",
        ],
      },
    ],
  },
  {
    slug: "postmark",
    name: "Postmark",
    kind: "system",
    summary:
      "Email threat detection that traces a message to its earliest reliable hop. Built for Smart India Hackathon 2026 by a team of six that I led.",
    overview:
      "Postmark verifies a message, places it, and leaves a forensic trail that an analyst " +
      "can follow afterwards. It answers problem statement SIH26106. I owned the backend: " +
      "the FastAPI service, the schema and access layer, and the test and branch workflow " +
      "the other five shipped against.",
    year: "2026",
    status: "submitted",
    stack: ["Python", "FastAPI", "asyncio", "PostgreSQL", "pytest"],
    note: "The code is private, as a hackathon submission. I can walk through it on request.",
    video: {
      id: "2DRy2nJ82qw",
      title: "Postmark: Tracing a Phishing Email to Its Earliest Reliable Hop",
    },
    featured: true,
    facts: [
      { key: "Role", value: "Team lead of six; owned the backend" },
      { key: "Event", value: "Smart India Hackathon 2026, problem statement SIH26106" },
      {
        key: "Team",
        value: "Backend, security and DevOps, ML, frontend and pitch",
      },
      {
        key: "Checks",
        value:
          "Received-chain parsing, SPF, DKIM and DMARC, hop geolocation and reverse DNS",
      },
      { key: "Service", value: "FastAPI with async request handling" },
      { key: "Store", value: "PostgreSQL: schema and access layer" },
    ],
    sections: [
      {
        heading: "Problem",
        body: [
          "Email threat detection is usually presented as a classification problem, and " +
            "classification is the part that demos well. What decides whether the tool is " +
            "usable comes after the verdict: an analyst has to be able to ask why this " +
            "message was flagged, where it came from and what else arrived from the same " +
            "place, and get an answer that holds up.",
          "That makes it a backend problem. The scoring produces a label; the system has " +
            "to store the evidence behind that label, keep it attributable, and serve it " +
            "back fast enough that checking is cheaper than guessing.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "FastAPI, with request handling async throughout. The work in this service is " +
            "almost entirely waiting: on DNS, on geolocation lookups, on the database. An " +
            "event loop holds far more concurrent requests on the same machine than threads " +
            "that spend most of their time idle.",
          "PostgreSQL from the start. Concurrent writers append evidence while analysts " +
            "read across it, which is exactly the workload SQLite’s single-writer model is " +
            "not built for.",
          "My second job was not code. Six people on a fixed deadline fail on " +
            "integration, not on features, so the schema, the access layer and the " +
            "branch-and-review workflow existed before the parallel work started. " +
            "Everyone built against a boundary that was already defined.",
        ],
      },
      {
        heading: "Trade-offs",
        body: [
          "**The evidence trail is append-only and unbounded.** That is hackathon scope. " +
            "Retention, partitioning and a real index strategy would have to exist before " +
            "anyone pointed live mail volume at it.",
          "**Tests cover the integration points first.** That was the right priority under " +
            "a deadline and is not enough outside one.",
        ],
      },
      {
        heading: "What I’d change",
        body: [
          "The boundary between the service and the scoring is the thinnest part. It " +
            "should be an explicit interface with a contract test, so the model can be " +
            "swapped, versioned or run remotely without the API layer knowing, and a " +
            "verdict can be traced back to the exact model version that produced it.",
        ],
      },
    ],
  },
  {
    slug: "site-auditor",
    name: "site-auditor",
    kind: "system",
    summary:
      "Concurrent crawler and link-health auditor built around bounded, deliberately polite concurrency.",
    overview:
      "An async crawler that walks a site, checks every link it finds, and reports what is " +
      "broken, written to be well-behaved rather than fast. The interesting constraints " +
      "are all limits: how many requests at once, how close together per host, what to " +
      "retry, when the crawl is finished, and what the site has asked you not to touch.",
    year: "2026",
    status: "active",
    statusNote: "crawl engine done, parsing and command line next",
    stack: [
      "Python 3.12",
      "asyncio",
      "httpx",
      "protego",
      "pytest",
      "`mypy --strict`",
      "ruff",
      "uv",
    ],
    repo: "https://github.com/subham-hq/site-auditor",
    featured: true,
    facts: [
      {
        key: "Engine",
        value:
          "One `asyncio.Queue` of pending work, drained by a worker pool in a `TaskGroup`",
      },
      {
        key: "Completion",
        value:
          "`queue.join()` decides when the crawl is done; workers are then cancelled explicitly",
      },
      {
        key: "Client",
        value:
          "One pooled `httpx.AsyncClient`, with every request bounded in time and in bytes",
      },
      {
        key: "Politeness",
        value: "Per-host request spacing and `robots.txt`, enforced in the fetch path",
      },
      {
        key: "Retries",
        value:
          "Full jitter: uniform over the whole backoff window, so failures don’t resynchronise",
      },
      {
        key: "Interfaces",
        value:
          "Protocols with structural fakes, so tests need no network and no mocking library",
      },
      {
        key: "Gate",
        value: "`mypy --strict` and ruff green from the first commit; nine ADRs",
      },
    ],
    sections: [
      {
        heading: "Problem",
        body: [
          "A crawler is the standard first async project because the naive version is " +
            "twenty lines. The naive version is also indistinguishable from a " +
            "denial-of-service attempt: unbounded concurrency, no spacing, no `robots.txt`, " +
            "retries that hammer whatever just failed.",
          "So I set myself the opposite exercise: build the limits first, and let " +
            "throughput be whatever politeness leaves over.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "An `asyncio.Queue` is the only list of pending work, drained by a pool of " +
            "workers inside a `TaskGroup`. `queue.join()` decides when the crawl is done and " +
            "the workers are then cancelled explicitly, so shutdown is a decision rather " +
            "than a side effect. Workers yield the event loop every 100 links, and " +
            "`crawl()` raises rather than return a report it cannot stand behind. It has " +
            "crawled 150 pages of docs.python.org under asyncio’s debug mode.",
          "One pooled `httpx.AsyncClient` serves the whole run, under explicit limits, with " +
            "every request bounded in time and in bytes. Creating a client per request is " +
            "the common error: it throws away connection reuse and quietly opens as many " +
            "sockets as you have URLs.",
          "Retries use full jitter, a delay drawn uniformly over the whole backoff window. " +
            "Without it, everything that failed together retries together, and the retry " +
            "storm is often worse than the original failure. Transport failures are counted " +
            "apart from findings, so a flaky network never reads as a broken site.",
          "Per-host spacing and `robots.txt` are enforced in the fetch path, not left to the " +
            "caller, because a politeness rule that depends on every call site remembering " +
            "it is not a rule. The frontier normalises and deduplicates URLs, caps depth " +
            "and pages, treats subdomains as distinct hosts, and rebinds the seed host " +
            "after a redirect, so a redirecting seed does not reject every link it yields.",
          "Collaborators are Protocols, and the tests use structural fakes, so the " +
            "engine, retries and shutdown are exercised with no network and no mocking " +
            "library. The fakes never import what they stand in for, so a test cannot " +
            "accidentally depend on the implementation.",
        ],
      },
      {
        heading: "Trade-offs",
        body: [
          "**asyncio rather than threads.** Crawling is I/O-bound almost end to end, so the " +
            "event loop holds far more in-flight requests per unit of memory. The cost is " +
            "that CPU-bound HTML parsing has to leave the loop deliberately, which is why " +
            "parsing is designed for a process pool rather than being awaited inline.",
          "**`mypy --strict` from the first commit, not added later.** Retrofitting types " +
            "onto async code is materially harder than writing them: the awaitable " +
            "boundaries are exactly where the annotations matter, and exactly where they " +
            "are painful to reconstruct afterwards.",
        ],
      },
      {
        heading: "What’s left",
        body: [
          "Phases 00 to 03 of 08 are done: the network layer, the frontier and the crawl " +
            "engine. Next come parsing off the event loop, the command line and a " +
            "benchmark. No performance figure goes into the README that the benchmark " +
            "cannot reproduce.",
        ],
      },
    ],
  },
  {
    slug: "subhambhattacharya-com",
    name: "subhambhattacharya.com",
    kind: "system",
    summary:
      "This site: a static export with a strict CSP, a Worker-relayed contact form and a daily GitHub data pipeline.",
    overview:
      "A personal engineering site that is also a small system: every page prerendered to " +
      "static files on Cloudflare Pages, a contact form relayed through a Cloudflare " +
      "Worker, and a build-time GitHub GraphQL pipeline refreshed every day. Pull-request " +
      "counts and GitHub figures come from typed records and the API, so the copy cannot " +
      "drift from them.",
    year: "2026",
    status: "shipped",
    stack: [
      "Next.js 15",
      "TypeScript (strict)",
      "Tailwind CSS v4",
      "Zod",
      "Cloudflare Pages",
      "Cloudflare Workers",
      "GitHub Actions",
    ],
    live: "https://subhambhattacharya.com",
    repo: "https://github.com/subham-hq/portfolio",
    featured: false,
    facts: [
      { key: "Output", value: "Static export: no server, no adapter, no cold start" },
      {
        key: "Headers",
        value: "Strict Content-Security-Policy, HSTS and `frame-ancestors 'none'`",
      },
      {
        key: "Contact",
        value: "A Zod-validated form, relayed by a Cloudflare Worker to Resend",
      },
      {
        key: "GitHub data",
        value:
          "GraphQL at build time, refreshed by a daily Action that commits the snapshot",
      },
      {
        key: "Open source",
        value: "Generated from a typed record that keeps merged and open work apart",
      },
      {
        key: "Design",
        value: "One text typeface, neutral colours, no animation, analytics or cookies",
      },
    ],
    sections: [
      {
        heading: "Design",
        body: [
          "The design is deliberately plain: one column, one text typeface, black on white " +
            "or the reverse, and hairlines for structure. Earlier versions had a WebGL hero " +
            "and motion throughout. They were removed because they cost load time and " +
            "attention and said nothing about the work.",
          "What is left loads fast, reads well on a phone, prints as a clean document, and " +
            "follows the reader’s system theme unless they choose otherwise.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "The whole site prerenders to plain HTML, CSS and JavaScript. Every route is a " +
            "file on a CDN edge, so there is no cold start and no server to patch, and " +
            "the same output deploys unchanged to any static host.",
          "GitHub data is fetched at build time from the GraphQL API and written to a " +
            "JSON snapshot that the pages render as static markup, with no browser fetch, " +
            "no third-party image host and no CSP exemption. A scheduled GitHub Action " +
            "refreshes and commits it daily, and the commit redeploys the site.",
          "Counts and project names in the copy are derived from typed records, not typed " +
            "out. Marking a pull request as merged updates the home page, the open-source " +
            "page and every sentence that names the projects.",
        ],
      },
      {
        heading: "Trade-offs",
        body: [
          "**A static export gives up ISR, Server Actions and on-demand image " +
            "optimisation.** Each is handled where it was needed: the contact form posts to " +
            "a Worker, images are sized at source, and fresh data arrives by rebuild.",
          "**The daily refresh commits to `main`.** That leaves a visible history of when the " +
            "numbers last moved, and it needs no repository secret. The previous design " +
            "depended on a deploy hook whose secret was never set, so the numbers sat " +
            "still for four months without anything looking broken.",
        ],
      },
    ],
  },
  {
    slug: "python-deep-dive",
    name: "python-deep-dive",
    kind: "study",
    summary:
      "Small, CI-checked Python projects on language mechanics: typed pipelines, exact money, generators, asyncio.",
    overview:
      "Four tested projects on core Python: datapipe, a fully typed pipeline of composable " +
      "validation and normalisation steps behind a 100% branch-coverage gate; a " +
      "command-line expense tracker with exact decimal money and atomic saves; a " +
      "memory-constant log analyser built on generators; and asyncio, threading and OOP " +
      "drills, including a benchmark of 200 HTTP requests run sequentially, threaded and " +
      "async.",
    year: "2026",
    status: "active",
    stack: ["Python 3.11–3.13", "`mypy --strict`", "pytest", "ruff", "GitHub Actions"],
    repo: "https://github.com/subham-hq/python-deep-dive",
    featured: false,
    facts: [
      { key: "Dependencies", value: "Standard library only, except one benchmark" },
      {
        key: "Gate",
        value: "`mypy --strict`, ruff and pytest on Python 3.11, 3.12 and 3.13",
      },
      {
        key: "Index",
        value: "Generated from per-project READMEs on every push to `main`",
      },
    ],
    sections: [],
  },
  {
    slug: "pg-lab",
    name: "pg-lab",
    kind: "study",
    summary:
      "A hands-on PostgreSQL 18 lab: notes that run, drills that measure, and a checkpoint taken cold.",
    overview:
      "Course notes rewritten as runnable SQL, each file checked to run top to bottom " +
      "before every commit; drills on the Pagila sample database, from CTEs to window " +
      "functions; and study notes on normalisation, ACID and isolation levels, indexing " +
      "with EXPLAIN ANALYZE on a seeded million-row table, locking, and MVCC with VACUUM.",
    year: "2026",
    status: "active",
    stack: ["PostgreSQL 18", "SQL", "EXPLAIN ANALYZE"],
    repo: "https://github.com/subham-hq/pg-lab",
    featured: false,
    sections: [],
  },
  {
    slug: "c-programming-fundamental",
    name: "c-programming-fundamental",
    kind: "study",
    summary: "C fundamentals: memory, pointers, and what Python is doing underneath.",
    overview:
      "Working through C to make the abstractions in higher-level code concrete: " +
      "manual memory management, pointer semantics, and the cost model behind " +
      "operations that look free in Python.",
    year: "2025",
    status: "active",
    stack: ["C", "GCC", "Make"],
    repo: "https://github.com/subham-hq/c-programming-fundamental",
    featured: false,
    sections: [],
  },
  {
    slug: "leetcode-solutions",
    name: "leetcode-solutions",
    kind: "study",
    summary: "Algorithm practice, kept for the reasoning rather than the answer.",
    overview:
      "Solutions kept for the write-ups: the approach, why it beats the obvious one, " +
      "and the complexity that follows. Graph search is the current concentration, " +
      "with the NeetCode roadmap tracked in a sibling repository.",
    year: "2026",
    status: "active",
    stack: ["Python", "C"],
    repo: "https://github.com/subham-hq/leetcode-solutions",
    featured: false,
    sections: [],
  },
  {
    slug: "python-web-data",
    name: "python_web_data_projects",
    kind: "study",
    summary: "Retrieving and parsing web data: HTTP, regex, JSON, XML, REST APIs.",
    overview:
      "Scripts and small projects for getting data out of the web and into a usable " +
      "shape: request handling, parsing, extraction and transformation across the " +
      "formats real services actually return.",
    year: "2025",
    status: "archived",
    stack: ["Python", "urllib", "BeautifulSoup", "JSON", "XML", "Regex"],
    repo: "https://github.com/subham-hq/python_web_data_projects",
    featured: false,
    sections: [],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const systemProjects = projects.filter((p) => p.kind === "system");
export const studyProjects = projects.filter((p) => p.kind === "study");

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

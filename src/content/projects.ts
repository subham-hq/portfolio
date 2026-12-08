/**
 * Project data.
 *
 * The `kind` field is doing real work here, so don't remove it.
 *
 *   "system" — something you designed, made trade-offs in, and can defend for
 *              thirty minutes in a technical interview.
 *   "study"  — deliberate practice. Real code, honestly labelled as learning.
 *
 * Presenting coursework as if it were product work is the fastest way to lose a
 * senior reviewer. Labelling it correctly costs nothing and buys credibility:
 * it says you know the difference. Promote a repo from "study" to "system" only
 * when the case study below can be filled in without hand-waving.
 *
 * Work done for an employer is not here — it is on /experience, described at
 * the level the employer would be comfortable with.
 */

export type ProjectKind = "system" | "study";

export interface CaseStudySection {
  heading: string;
  body: string[];
}

export interface ProjectVideo {
  /** YouTube id — the part after `v=` or `youtu.be/`, not the whole URL. */
  id: string;
  /** Iframe title and the play button's accessible name. */
  title: string;
  /** Optional local poster in /public. Without one the facade draws itself. */
  poster?: string;
  caption?: string;
}

export interface Project {
  slug: string;
  name: string;
  kind: ProjectKind;
  /** One line. Appears in listings and OG cards. */
  summary: string;
  /** Two or three sentences. Appears at the top of the detail page. */
  overview: string;
  year: string;
  status: "shipped" | "active" | "archived";
  /** Short status note shown beside the status, e.g. "Phases 00–03 of 08". */
  statusNote?: string;
  stack: string[];
  /**
   * Omitted when there is no public repository. Say why in `repoNote` rather
   * than leaving a reader to assume there is nothing to show — an unexplained
   * missing link reads as a gap, an explained one reads as a decision.
   */
  repo?: string;
  repoNote?: string;
  /** A running deployment. Rendered as "Live". */
  live?: string;
  demo?: string;
  /** Anything else worth a button: a release, a write-up. */
  links?: { label: string; href: string }[];
  /** Renders a click-to-load player on the case study page. */
  video?: ProjectVideo;
  featured: boolean;
  /** Left empty for study repos — the UI renders a correct empty state instead. */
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
      "Multi-tenant B2B ordering SaaS — rebuilt from a CS50 project into a tested, deployed product.",
    overview:
      "A supplier publishes a private catalogue and invites business clients by email; " +
      "clients order through their own portal, and the supplier's team approves, rejects " +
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
    repo: "https://github.com/subham-hq/orderflow",
    live: "https://orderflow.subhambhattacharya.com",
    links: [
      {
        label: "v2.0 release",
        href: "https://github.com/subham-hq/orderflow/releases/tag/v2.0",
      },
    ],
    video: {
      id: "xvPRFuExpm0",
      title: "OrderFlow — the original CS50x walkthrough",
      caption:
        "The original CS50x version. v2.0 is a ground-up rebuild of everything shown here.",
    },
    featured: true,
    facts: [
      {
        key: "Tenancy",
        value:
          "Company-scoped lookups on every query — another company's IDs return 404, never 403",
      },
      {
        key: "Order states",
        value:
          "pending → approved → fulfilled, with rejected (reason required) and cancelled as exits — each move row-locked and logged",
      },
      {
        key: "Checkout",
        value:
          "Idempotent: a one-time key plus a unique constraint, so a double click is one order",
      },
      { key: "Order numbers", value: "Per company, taken under SELECT … FOR UPDATE" },
      {
        key: "Money",
        value: "Integer paise, GST in basis points, Decimal half-up rounding",
      },
      {
        key: "Sessions",
        value: "A per-user auth version — a password change signs out every device",
      },
      { key: "Tests", value: "1,987 at 97.7% coverage, on SQLite and PostgreSQL 17" },
      {
        key: "CI",
        value:
          "ruff, a 90% coverage gate, Alembic upgrade, drift, downgrade and re-upgrade",
      },
      {
        key: "Deploy",
        value:
          "Render Blueprint — web service and managed PostgreSQL on a private network",
      },
    ],
    sections: [
      {
        heading: "Problem",
        body: [
          "A single-tenant order tool is straightforward. The moment more than one " +
            "company shares a deployment, every query becomes a place where one " +
            "customer can read another's data — and a leak here is not a bug report, " +
            "it is the end of the product.",
          "The second problem is the order itself. An order is not a row that gets " +
            "edited; it moves through states, only some moves are legal, and each one " +
            "has to happen exactly once — including when a client double-clicks, two " +
            "admins act at the same moment, or a catalogue price changes after the " +
            "invoice went out.",
        ],
      },
      {
        heading: "From CS50 project to v2.0",
        body: [
          "OrderFlow started as my CS50x final project: one 1,986-line Flask file on the " +
            "CS50 SQL library, with 23 templates. An audit logged 119 issues, each " +
            "independently confirmed. v1.0.1 fixed the four high-severity ones; v2.0 is a " +
            "ground-up rebuild in 149 commits, merged through a reviewed pull request.",
          "Rechecked against all 119 findings afterwards: 94 fixed by the rebuild, 5 made " +
            "obsolete by it, and the other 20 fixed since. A security review, an end-to-end " +
            "bug hunt and two code reviews then found 55 more issues, none critical or " +
            "high — 52 fixed with regression tests, 3 accepted with reasons.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "A Flask 3 app factory with blueprints over a service layer: 43 modules, about " +
            "7,900 lines of Python, 63 routes and 73 templates on a hand-written CSS design " +
            "system. Pages work without JavaScript.",
          "Tenancy is enforced at the data-access boundary rather than in the templates. " +
            "Every query goes through company-scoped lookups, so another company's ID " +
            "returns 404 — not 403, which would confirm the record exists. That guarantee " +
            "is held by tests run with two companies, not by discipline.",
          "The order lifecycle is a server-side state machine: each change under a row " +
            "lock and written to a timeline, rejection only with a reason. Per-company " +
            "order numbers are taken under SELECT … FOR UPDATE, and checkout is idempotent " +
            "— a one-time key plus a unique constraint — so a double click never creates " +
            "two orders. Lines snapshot price and GST rate, so a catalogue edit never alters " +
            "an invoice.",
          "Money is integer paise with per-line GST in basis points and Decimal half-up " +
            "rounding. The float price conversion it replaced stored 65,624 of 1,000,000 " +
            "prices a paisa wrong; the new one stores none.",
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
            "CSRF on every form, clickjacking and open-redirect protection, emailed tokens " +
            "redacted from logs — and no production start without real secrets.",
        ],
      },
      {
        heading: "Trade-offs",
        body: [
          "Server-rendered Jinja, not an API plus a SPA. The system has no second client, " +
            "so a JSON API would have been an interface built for an imaginary consumer. " +
            "Adding one later is a smaller job than maintaining one that nothing calls.",
          "SQLite locally and in tests, PostgreSQL 17 in production — and the whole suite " +
            "runs on both in CI, so a difference between them cannot hide. Migrations run " +
            "before gunicorn starts, and CI checks upgrade, drift, downgrade and re-upgrade.",
          "Row-scoped tenancy, not a database per tenant. Simpler to operate and adequate " +
            "at this size; schema-per-tenant is the next step if a customer ever requires " +
            "physical separation.",
        ],
      },
    ],
  },
  {
    slug: "postmark",
    name: "Postmark",
    kind: "system",
    summary:
      "Email threat detection that traces a message to its earliest reliable hop — built by a team of six.",
    overview:
      "An email forensics and threat detection platform built for Smart India Hackathon " +
      "2026 under problem statement SIH26106: verify a message, place it, and leave a " +
      "forensic trail an analyst can actually follow afterwards. I led a team of six and " +
      "owned the backend — the FastAPI service, the schema and access layer, and the test " +
      "and branch workflow the other five shipped against.",
    year: "2026",
    status: "shipped",
    stack: ["Python", "FastAPI", "asyncio", "PostgreSQL", "pytest", "Git workflows"],
    repoNote: "Private by design — hackathon submission. Walkthrough on request.",
    demo: "https://youtu.be/2DRy2nJ82qw",
    video: {
      id: "2DRy2nJ82qw",
      title: "Postmark: Tracing a Phishing Email to Its Earliest Reliable Hop",
      caption: "Demo walkthrough",
    },
    featured: true,
    facts: [
      { key: "Role", value: "Team lead — six engineers, backend owner" },
      { key: "Event", value: "Smart India Hackathon 2026 · problem statement SIH26106" },
      {
        key: "Team",
        value:
          "Backend, security and DevOps, ML, frontend and pitch — split by discipline",
      },
      {
        key: "Checks",
        value:
          "Received-chain parsing, SPF, DKIM and DMARC, hop geolocation and reverse DNS",
      },
      { key: "Service", value: "FastAPI with async request handling" },
      { key: "Store", value: "PostgreSQL — schema and access layer" },
      { key: "Source", value: "Private. This is a submission, not a product." },
    ],
    sections: [
      {
        heading: "Problem",
        body: [
          "Email threat detection is usually presented as a classification " +
            "problem, and classification is the part that demos well. The part " +
            "that decides whether the tool is usable is what happens after the " +
            "verdict: an analyst has to be able to ask why this message was " +
            "flagged, where it came from, and what else arrived from the same " +
            "place — and get an answer that holds up.",
          "That reframes it as a backend problem. The scoring produces a label; the " +
            "system has to store the evidence behind that label, keep it " +
            "attributable, and serve it back fast enough that checking is cheaper " +
            "than guessing.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "FastAPI, with request handling async throughout. The work in this " +
            "service is almost entirely waiting — on DNS, on geolocation lookups, on " +
            "the database. An event loop holds far more concurrent requests on the " +
            "same box than threads that spend most of their memory idle.",
          "PostgreSQL from the start. Forensic intelligence means concurrent writers " +
            "appending evidence while analysts read across it, and that is precisely the " +
            "workload SQLite's single-writer model is not built for.",
          "My second job was not code. Six people on a fixed deadline fail on " +
            "integration, not on features, so the schema, the access layer and the " +
            "branch-and-review workflow existed before the parallel work started. " +
            "Everyone built against a boundary that was already defined.",
        ],
      },
      {
        heading: "Trade-offs",
        body: [
          "The repository is private, and it stays private. A hackathon submission " +
            "is written to a deadline and the code shows it; publishing it to look " +
            "productive would invite exactly the scrutiny it was never built to " +
            "survive. The architecture is the part worth discussing, and I can " +
            "walk anyone through it.",
          "Hackathon scope means the evidence trail is append-only and unbounded. " +
            "Retention, partitioning and a real index strategy are the first three " +
            "things that would need to exist before anyone pointed live mail " +
            "volume at it.",
        ],
      },
      {
        heading: "What I'd change",
        body: [
          "The boundary between the service and the scoring is the thinnest part. It " +
            "should be an explicit interface with a contract test, so the model can be " +
            "swapped, versioned, or run remotely without the API layer knowing — and so " +
            "a verdict can be traced back to the exact model version that produced it.",
          "Test coverage was written to protect the integration points, which was " +
            "the right priority under a deadline and is not sufficient outside one.",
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
      "An async crawler that walks a site, checks every link it finds, and reports what " +
      "is broken — written to be well-behaved rather than fast. The interesting " +
      "constraints are all limits: how many requests at once, how close together per " +
      "host, what to retry, when the crawl is actually finished, and what the site has " +
      "asked you not to touch.",
    year: "2026",
    status: "active",
    statusNote: "Phases 00–03 of 08",
    stack: [
      "Python 3.12",
      "asyncio",
      "httpx",
      "protego",
      "pytest",
      "mypy --strict",
      "ruff",
      "uv",
    ],
    repo: "https://github.com/subham-hq/site-auditor",
    featured: true,
    facts: [
      {
        key: "Engine",
        value:
          "One asyncio.Queue of pending work, drained by a worker pool in a TaskGroup",
      },
      {
        key: "Completion",
        value:
          "queue.join() decides when the crawl is done; workers are then cancelled explicitly",
      },
      {
        key: "Client",
        value:
          "One pooled httpx.AsyncClient — every request bounded in time and in bytes",
      },
      {
        key: "Politeness",
        value: "Per-host request spacing; robots.txt parsed, not assumed",
      },
      {
        key: "Retries",
        value:
          "Full jitter — uniform over the whole backoff window, so failures don't resynchronise",
      },
      {
        key: "Interfaces",
        value:
          "Protocols with structural fakes — no network or mocking library in the tests",
      },
      {
        key: "Gate",
        value: "mypy --strict and ruff green from the first commit; nine ADRs",
      },
      {
        key: "Status",
        value:
          "Phases 00–03 of 08 done; parsing off the event loop, a CLI and a benchmark next",
      },
    ],
    sections: [
      {
        heading: "Problem",
        body: [
          "A crawler is the standard first async project because the naive version " +
            "is twenty lines. The naive version is also indistinguishable from a " +
            "denial-of-service attempt: unbounded concurrency, no spacing, no " +
            "robots.txt, retries that hammer whatever just failed.",
          "So the exercise I actually wanted was the opposite one — build the " +
            "limits first and let throughput be whatever politeness leaves over.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "An asyncio.Queue is the only list of pending work, drained by a pool of " +
            "workers inside a TaskGroup. queue.join() decides when the crawl is done and " +
            "the workers are then cancelled explicitly, so shutdown is a decision rather " +
            "than a side effect. Workers yield the event loop every 100 links, and " +
            "crawl() raises rather than return a report it cannot stand behind — it has " +
            "crawled 150 pages of docs.python.org under asyncio's debug mode.",
          "One pooled httpx.AsyncClient for the whole run, under explicit limits, with " +
            "every request bounded in time and in bytes. Creating a client per request " +
            "is the common error: it throws away connection reuse and quietly opens as " +
            "many sockets as you have URLs.",
          "Retries use full jitter — a delay drawn uniformly over the whole backoff " +
            "window. Without it, everything that failed together retries together, and " +
            "the retry storm is often worse than the original failure. Transport " +
            "failures are counted apart from findings, so a flaky network never reads " +
            "as a broken site.",
          "Per-host spacing and robots.txt are enforced in the fetch path, not left to " +
            "the caller — a politeness rule that depends on every call site remembering " +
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
          "asyncio rather than threads. Crawling is I/O-bound almost end to end, " +
            "so the event loop holds far more in-flight requests per unit of " +
            "memory. The cost is that CPU-bound HTML parsing has to leave the loop " +
            "deliberately — which is why parsing is designed for a process pool " +
            "rather than being awaited inline.",
          "mypy --strict from the first commit rather than added later. Retrofitting " +
            "types onto async code is materially harder than writing them: the " +
            "awaitable boundaries are exactly where the annotations matter, and " +
            "exactly where they are painful to reconstruct afterwards.",
        ],
      },
      {
        heading: "What's left",
        body: [
          "Phases 00 to 03 of 08 are done: the network layer, the frontier and the crawl " +
            "engine. Next come parsing off the event loop, the command line and a " +
            "benchmark — and no performance figure goes into the README that the " +
            "benchmark cannot reproduce. Listed as active for that reason, rather than " +
            "presented as finished.",
        ],
      },
    ],
  },
  {
    slug: "subhambhattacharya-com",
    name: "subhambhattacharya.com",
    kind: "system",
    summary:
      "This site — a static export with a strict CSP, a Worker-relayed contact form and a daily GitHub data pipeline.",
    overview:
      "A personal engineering site that is also a small system: every page prerendered to " +
      "static files on Cloudflare Pages, a contact form relayed through a Cloudflare " +
      "Worker, and a build-time GitHub GraphQL pipeline refreshed every day. Every " +
      "number on it is derived from a typed record or the API, so the copy cannot drift " +
      "from the facts it states.",
    year: "2026",
    status: "active",
    stack: [
      "Next.js 15",
      "TypeScript (strict)",
      "Tailwind CSS v4",
      "Zod",
      "Cloudflare Pages",
      "Cloudflare Workers",
      "GitHub Actions",
    ],
    repo: "https://github.com/subham-hq/portfolio",
    live: "https://subhambhattacharya.com",
    featured: false,
    facts: [
      { key: "Output", value: "Static export — no server, no adapter, no cold start" },
      {
        key: "Headers",
        value: "Strict Content-Security-Policy, HSTS and frame-ancestors 'none'",
      },
      { key: "Contact", value: "Zod-validated form → Cloudflare Worker → Resend" },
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
        value: "One typeface, five neutral colours, no animation, analytics or cookies",
      },
    ],
    sections: [
      {
        heading: "Design",
        body: [
          "The design is deliberately plain: one column, one typeface, black on white or " +
            "the reverse, and hairlines for structure. Earlier versions had a WebGL hero " +
            "and motion throughout. They were removed because they cost load time and " +
            "attention and said nothing about the work.",
          "What is left loads fast, reads well on a phone, prints as a clean document, and " +
            "follows the reader's system theme unless they choose otherwise.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "The whole site prerenders to plain HTML, CSS and JavaScript. Every route is a " +
            "file on a CDN edge, so there is no cold start and no server to patch, and " +
            "the same output deploys unchanged to any static host.",
          "GitHub data is fetched at build time from the GraphQL API and written to a " +
            "JSON snapshot that the pages render as static markup — no browser fetch, no " +
            "third-party image host, no CSP exemption. A scheduled GitHub Action " +
            "refreshes and commits it daily, and the commit redeploys the site.",
          "Counts and project names in the copy are derived from typed records, not " +
            "typed out. Adding a merged pull request updates the hero figure, the open " +
            "source page and every sentence that names the projects.",
        ],
      },
      {
        heading: "Trade-offs",
        body: [
          "A static export gives up ISR, Server Actions and on-demand image " +
            "optimisation. Each is handled where it was needed — the contact form posts " +
            "to a Worker, images are sized at source, and fresh data arrives by rebuild.",
          "The daily refresh commits to main. That leaves a visible history of when the " +
            "numbers last moved, and it needs no repository secret — the previous design " +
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
      "Small, CI-checked Python projects on language mechanics — typed pipelines, exact money, generators, asyncio.",
    overview:
      "Four tested projects on core Python: datapipe, a fully typed pipeline of composable " +
      "validation and normalisation steps behind a 100% branch-coverage gate; a " +
      "command-line expense tracker with exact decimal money and atomic saves; a " +
      "memory-constant log analyser built on generators; and asyncio, threading and OOP " +
      "drills, including a benchmark of 200 HTTP requests run sequentially, threaded and " +
      "async.",
    year: "2026",
    status: "active",
    stack: ["Python 3.11–3.13", "mypy --strict", "pytest", "ruff", "GitHub Actions"],
    repo: "https://github.com/subham-hq/python-deep-dive",
    featured: false,
    facts: [
      { key: "Dependencies", value: "Standard library only, except one benchmark" },
      {
        key: "Gate",
        value: "mypy --strict, ruff and pytest on Python 3.11, 3.12 and 3.13",
      },
      { key: "Index", value: "Generated from per-project READMEs on every push to main" },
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
    summary: "C fundamentals — memory, pointers, and what Python is doing underneath.",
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
      "shape — request handling, parsing, extraction and transformation across the " +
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

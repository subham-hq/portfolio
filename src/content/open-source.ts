/**
 * Upstream contributions.
 *
 * This file exists because a repository list is not the same claim as a merged
 * pull request. Anyone can publish a repository; a merged PR means a maintainer
 * of a project they did not have to be polite about read the diff and took it.
 *
 * Rules for editing:
 *
 *   1. `state` is checked against GitHub, not against memory. A PR listed as
 *      merged that a reviewer opens and finds open is worse than omitting it —
 *      it invalidates everything else on the page. Open work is listed as open.
 *      Last checked: 18 December 2026.
 *   2. For merged work, `detail` states the defect, the fix, and why the
 *      distinction mattered. "Fixed a bug" is not a contribution record; it is
 *      a commit message. Open work gets one line — it has not earned more yet.
 *   3. Projects are ordered by merged work first. Adding a project or a PR
 *      updates every count and every sentence that names the projects.
 */

export type ContributionState = "merged" | "open";

export interface Contribution {
  /** PR number, unique within a repo. */
  number: number;
  title: string;
  url: string;
  state: ContributionState;
  /** ISO date. Merge date for merged work, opened date for work in review. */
  date: string;
  /** Merged: defect → fix → why it mattered. Open: one line. */
  detail: string;
  closes?: { label: string; url: string };
  /** The upstream release that shipped it. */
  release?: { label: string; url: string };
  /** A published advisory crediting the fix. */
  advisory?: { label: string; url: string };
  tags: string[];
}

export interface UpstreamProject {
  id: string;
  name: string;
  repo: string;
  url: string;
  /** One line: what the project is, for a reader who has not heard of it. */
  blurb: string;
  contributions: Contribution[];
}

const pr = (repo: string, n: number) => `https://github.com/${repo}/pull/${n}`;
const issue = (repo: string, n: number) => `https://github.com/${repo}/issues/${n}`;

const CELERY = "celery/celery";
const OTEL = "open-telemetry/opentelemetry-python-contrib";
const STRAWBERRY = "strawberry-graphql/strawberry";
const LITESTAR = "litestar-org/litestar";
const SQLALCHEMY = "sqlalchemy/sqlalchemy";
const IANVS = "kubeedge/ianvs";
const SUGAR = "sugarlabs/sugar-ai";

export const ADVISORY_URL =
  "https://github.com/strawberry-graphql/strawberry/security/advisories/GHSA-6qmf-pw9w-hgj4";

export const upstream: UpstreamProject[] = [
  {
    id: "celery",
    name: "Celery",
    repo: CELERY,
    url: `https://github.com/${CELERY}`,
    blurb:
      "Distributed task queue for Python — the background-job layer under a large share of Python web services.",
    contributions: [
      {
        number: 10784,
        title: "Fail the outer chord when a chord nested in its header fails",
        url: pr(CELERY, 10784),
        state: "merged",
        date: "2026-12-09",
        detail:
          "When a chord nested in another chord's header failed, the outcome depended on " +
          "the shape and the result backend: the errback ran zero to three times, and on " +
          "Redis and memcached the outer chord often stayed PENDING forever, so nothing " +
          "reported the failure. The inner chord's failure now counts as a failed part of " +
          "the outer chord, under the id of each task the outer chord joins, so the outer " +
          "chord fails and its errback runs once. That retired a special case in " +
          "link_error() that caused duplicate calls, and chord.set_immutable() no longer " +
          "raises AttributeError after freeze(). A reviewer ran 26 failing nested shapes on " +
          "Redis, PostgreSQL and memcached: 25 now give one errback call and a failed outer " +
          "chord on all three (the 26th hangs on main as well), and the 11 new integration " +
          "cases on a Redis worker all fail on main.",
        closes: { label: "#10783", url: issue(CELERY, 10783) },
        tags: ["Canvas", "Error handling", "Result backends", "Redis", "PostgreSQL"],
      },
      {
        number: 10778,
        title: "Give a chord's link and link_error options to its body only",
        url: pr(CELERY, 10778),
        state: "merged",
        date: "2026-10-26",
        detail:
          "_chord.run() passed link and link_error to the header group as well as the " +
          "body. Groups reject those options, so chord.apply_async(link=...) raised " +
          "TypeError — and when a chain ending in a chord had a callback, the worker " +
          "marked a successful task FAILURE and skipped the header and the callback. " +
          "Eager mode takes another path, so the test suite never saw it. Options now " +
          "reach the body only, cloned so one call's callback cannot mutate the caller's " +
          "signatures, and errbacks linked to a group body now fire when the header fails " +
          "(none before, one per task after). Shipped with 54 new test cases, 14 of them " +
          "on a real Redis worker, a 106-scenario comparison against main for the " +
          "maintainers, and mutation testing that caught 29 of 30 injected bugs.",
        closes: { label: "#10781", url: issue(CELERY, 10781) },
        release: {
          label: "5.7.0",
          url: "https://github.com/celery/celery/releases/tag/v5.7.0",
        },
        tags: [
          "Canvas",
          "Distributed tasks",
          "Redis",
          "Integration tests",
          "Mutation testing",
        ],
      },
    ],
  },
  {
    id: "opentelemetry",
    name: "OpenTelemetry",
    repo: OTEL,
    url: `https://github.com/${OTEL}`,
    blurb:
      "CNCF observability framework — the instrumentation and exporter packages for Python.",
    contributions: [
      {
        number: 5137,
        title: "Apply instrument() options to every Falcon app, not just the first",
        url: pr(OTEL, 5137),
        state: "merged",
        date: "2026-11-06",
        detail:
          "FalconInstrumentor gave every Falcon app the same options dict, and the first " +
          "app popped the tracer and meter providers, request attributes and hooks out of " +
          "it — so every later app silently fell back to the global providers and ran no " +
          "hooks. It also inserted its middleware into the caller's own list, which piled " +
          "up across apps sharing it and failed outright on a tuple. Both are now copied, " +
          "with a test for each case.",
        tags: ["Observability", "Falcon", "Shared mutable state", "pytest"],
      },
      {
        number: 5136,
        title: "Report invalid library versions as dependency conflicts",
        url: pr(OTEL, 5136),
        state: "merged",
        date: "2026-11-06",
        detail:
          "Before activating an instrumentation, opentelemetry-instrumentation checks the " +
          "installed library's version — and crashed on versions that are not PEP 440, " +
          "such as Ubuntu's 0.23ubuntu1, and on dist-infos with no Version field. One such " +
          "package aborted auto-instrumentation part-way: with a jinja2 reporting " +
          "1.0-SNAPSHOT, only 26 of 50 instrumentations loaded and telemetry went silently " +
          "missing. A missing or invalid version now counts as outside any range, so the " +
          "library is reported as a dependency conflict and skipped with a log message, " +
          "identically on packaging 18–26 and Python 3.10–3.15. End to end, the loader " +
          "went from 26 to 49 of 50.",
        tags: ["Observability", "Packaging", "PEP 440", "Failure modes"],
      },
      {
        number: 5134,
        title: "Fix the inverted insecure_skip_verify TLS option",
        url: pr(OTEL, 5134),
        state: "merged",
        date: "2026-10-07",
        detail:
          "The Prometheus remote-write exporter passed tls_config's " +
          "insecure_skip_verify straight through as the verify argument to " +
          "requests.post, which inverted it: True kept certificate checks on, " +
          "and False — the value that reads as the safe choice — silently " +
          "turned them off, leaving metric exports open to interception by " +
          "anything on the network path. The fix negates the value so the option " +
          "means what the Prometheus remote_write setting it is named after means. " +
          "It shipped with a regression test parametrized over both values that " +
          "fails before the change and passes after, plus an end-to-end check " +
          "against a self-signed HTTPS server.",
        closes: { label: "#1467", url: issue(OTEL, 1467) },
        tags: ["TLS", "Security", "Observability", "Prometheus", "Regression test"],
      },
      {
        number: 5135,
        title: "Make opentelemetry-bootstrap honour library version checks",
        url: pr(OTEL, 5135),
        state: "open",
        date: "2026-10-03",
        detail: "The same invalid-version bug as #5136, in opentelemetry-bootstrap.",
        tags: ["Packaging"],
      },
    ],
  },
  {
    id: "strawberry",
    name: "Strawberry GraphQL",
    repo: STRAWBERRY,
    url: `https://github.com/${STRAWBERRY}`,
    blurb: "GraphQL library for Python, built on type hints and dataclasses.",
    contributions: [
      {
        number: 4646,
        title: "Fix ListConnection returning every item for last: 0",
        url: pr(STRAWBERRY, 4646),
        state: "merged",
        date: "2026-12-01",
        detail:
          "With last and no before, ListConnection kept the tail of the list with " +
          "edges[-last:] — and for last: 0 that is edges[-0:], the whole list. One request " +
          "returned every item behind the field and ignored relay_max_results, the limit " +
          "that exists to stop exactly that. It now returns no edges, as the Relay " +
          "connection spec describes, and reads at most one item to set hasPreviousPage " +
          "instead of resolving the whole source, with sync and async tests. The " +
          "maintainers published it, together with a related before-cursor bypass, as a " +
          "security advisory crediting me as remediation developer.",
        release: {
          label: "0.343.1",
          url: "https://github.com/strawberry-graphql/strawberry/releases/tag/0.343.1",
        },
        advisory: { label: "GHSA-6qmf-pw9w-hgj4", url: ADVISORY_URL },
        tags: ["Security", "GraphQL", "Relay", "Pagination", "Async"],
      },
      {
        number: 4591,
        title: "Correct the dataclass_transform ordering metadata",
        url: pr(STRAWBERRY, 4591),
        state: "merged",
        date: "2026-08-30",
        detail:
          "Strawberry's decorators declared order_default=True in their PEP 681 " +
          "dataclass_transform metadata, which promises a type checker that ordering " +
          "methods will be generated. At runtime Strawberry wraps dataclasses with " +
          "ordering disabled. Static and runtime behaviour disagreed, and the cost " +
          "landed on users: mypy and ty rejected valid hand-written __lt__ and __gt__ " +
          "implementations on Strawberry types. Corrected to order_default=False " +
          "across the core, federation and schema-directive decorators, with " +
          "regression coverage on each.",
        tags: ["PEP 681", "Type system", "mypy", "Dataclasses"],
      },
      {
        number: 4581,
        title: "Make the resolver documentation examples self-contained",
        url: pr(STRAWBERRY, 4581),
        state: "merged",
        date: "2026-08-29",
        detail:
          "Two resolver examples depended on a type defined earlier on the page, so " +
          "copying either one into a file raised NameError — the first thing a new " +
          "user does with a documentation snippet is run it. Both examples now carry " +
          "their own import and type definition and execute standalone.",
        tags: ["Documentation", "Developer experience"],
      },
      {
        number: 4648,
        title: "Return 400 instead of 500 for malformed multipart upload requests",
        url: pr(STRAWBERRY, 4648),
        state: "open",
        date: "2026-10-01",
        detail:
          "A malformed upload is the client's error; it should not read as a server fault.",
        tags: ["HTTP semantics"],
      },
      {
        number: 4647,
        title: "Return 400 instead of 500 for malformed JSON request bodies",
        url: pr(STRAWBERRY, 4647),
        state: "open",
        date: "2026-10-01",
        detail: "The same distinction for request bodies that are not valid JSON.",
        tags: ["HTTP semantics"],
      },
    ],
  },
  {
    id: "litestar",
    name: "Litestar",
    repo: LITESTAR,
    url: `https://github.com/${LITESTAR}`,
    blurb: "Light, flexible and extensible ASGI framework for Python.",
    contributions: [
      {
        number: 4990,
        title: "Return 413 when the multipart form part limit is exceeded",
        url: pr(LITESTAR, 4990),
        state: "merged",
        date: "2026-08-15",
        detail:
          "A multipart upload that exceeded the configured part limit was rejected " +
          "with 400 Bad Request. 400 tells a client its request was malformed, so a " +
          "client that had sent a perfectly well-formed upload — just a large one — " +
          "could not tell the two cases apart, and no retry or chunking strategy " +
          "could be written against it. Limit violations now return 413 Request " +
          "Entity Too Large while genuinely malformed bodies keep 400, and files " +
          "already written to disk are still cleaned up on the error path. Shipped " +
          "with regression tests, a changelog entry and a breaking-change note.",
        closes: { label: "#4439", url: issue(LITESTAR, 4439) },
        tags: ["HTTP semantics", "ASGI", "Multipart", "Breaking change"],
      },
      {
        number: 5105,
        title: "Correct data-handling bugs in the generic mock repositories",
        url: pr(LITESTAR, 5105),
        state: "open",
        date: "2026-10-01",
        detail:
          "Data-handling bugs in the generic in-memory repositories used for testing.",
        tags: ["Testing"],
      },
    ],
  },
  {
    id: "sqlalchemy",
    name: "SQLAlchemy",
    repo: SQLALCHEMY,
    url: `https://github.com/${SQLALCHEMY}`,
    blurb: "The database toolkit and ORM for Python.",
    contributions: [
      {
        number: 13515,
        title: "Support ORM relationship mappings for TextualSelect",
        url: pr(SQLALCHEMY, 13515),
        state: "open",
        date: "2026-08-15",
        detail: "ORM relationship mappings for TextualSelect.",
        tags: ["ORM"],
      },
    ],
  },
  {
    id: "ianvs",
    name: "KubeEdge Ianvs",
    repo: IANVS,
    url: `https://github.com/${IANVS}`,
    blurb:
      "CNCF distributed synergy AI benchmarking framework for edge–cloud collaborative learning.",
    contributions: [
      {
        number: 784,
        title: "Preserve the source JSONL during key normalisation",
        url: pr(IANVS, 784),
        state: "open",
        date: "2026-08-13",
        detail: "Normalising keys no longer rewrites the user's source data.",
        tags: ["Data integrity"],
      },
      {
        number: 780,
        title: "Preserve the hyperparameter config during parsing",
        url: pr(IANVS, 780),
        state: "open",
        date: "2026-08-13",
        detail: "Parsing no longer mutates the configuration it reads.",
        tags: ["Configuration"],
      },
      {
        number: 758,
        title: "Warn on deprecated and unknown dataset config fields",
        url: pr(IANVS, 758),
        state: "open",
        date: "2026-08-12",
        detail:
          "A mistyped key was stored and ignored, so runs failed much later with an " +
          "error naming keys the user never wrote; the warning moves that to parse time.",
        tags: ["Diagnostics"],
      },
      {
        number: 756,
        title: "Correct the filename in the Data Info File error message",
        url: pr(IANVS, 756),
        state: "open",
        date: "2026-08-11",
        detail:
          "The error named data_info.json while the loader looked for metadata.json, so " +
          "following the message reproduced the error.",
        tags: ["Error messages"],
      },
    ],
  },
  {
    id: "sugar-ai",
    name: "Sugar Labs sugar-ai",
    repo: SUGAR,
    url: `https://github.com/${SUGAR}`,
    blurb: "The AI service behind Sugar's learning activities for children.",
    contributions: [
      {
        number: 184,
        title: "Return to the panel after approve, deny and toggle actions",
        url: pr(SUGAR, 184),
        state: "open",
        date: "2026-10-03",
        detail: "Admin actions land back where they started.",
        tags: ["Admin"],
      },
      {
        number: 183,
        title: "Keep line breaks when pasting code into the chat",
        url: pr(SUGAR, 183),
        state: "open",
        date: "2026-10-03",
        detail: "Pasted code keeps its shape.",
        tags: ["UI"],
      },
      {
        number: 182,
        title: "Only redeploy on pushes to main",
        url: pr(SUGAR, 182),
        state: "open",
        date: "2026-10-03",
        detail: "The deploy webhook ignores pushes to other branches.",
        tags: ["Deploys"],
      },
      {
        number: 181,
        title: "Return 503 from /health when the backend is not healthy",
        url: pr(SUGAR, 181),
        state: "open",
        date: "2026-10-03",
        detail:
          "A health check that always says 200 cannot take a broken instance out of rotation.",
        tags: ["HTTP semantics"],
      },
      {
        number: 180,
        title: "Stop /change-model from crashing on every request",
        url: pr(SUGAR, 180),
        state: "open",
        date: "2026-10-03",
        detail: "The model-switch endpoint works again.",
        tags: ["API"],
      },
      {
        number: 179,
        title: "Escape AI answers before rendering them as HTML",
        url: pr(SUGAR, 179),
        state: "open",
        date: "2026-10-03",
        detail:
          "Model output is untrusted input; rendering it unescaped is an injection path.",
        tags: ["Security"],
      },
      {
        number: 178,
        title: "Keep disabled API keys disabled on OAuth login",
        url: pr(SUGAR, 178),
        state: "open",
        date: "2026-10-03",
        detail: "Signing in no longer re-enables a key an admin turned off.",
        tags: ["Security", "OAuth"],
      },
    ],
  },
];

/** Issues filed upstream, with what became of each. */
export interface ReportedIssue {
  project: string;
  number: number;
  title: string;
  url: string;
  outcome: string;
}

export const reportedIssues: ReportedIssue[] = [
  {
    project: "Celery",
    number: 10781,
    title:
      "chord.apply_async(link=...) raises TypeError, and a chain ending in a chord with a callback fails on the worker",
    url: issue(CELERY, 10781),
    outcome: "Fixed by my PR #10778",
  },
  {
    project: "Celery",
    number: 10782,
    title: "task.map() and task.starmap() ignore options stored on the signature",
    url: issue(CELERY, 10782),
    outcome: "Fixed by another contributor in #10787",
  },
  {
    project: "Celery",
    number: 10783,
    title:
      "chain(..., chord).on_error() never calls the errback when the header contains a nested chord",
    url: issue(CELERY, 10783),
    outcome: "Fixed by my PR #10784",
  },
  {
    project: "KubeEdge Ianvs",
    number: 735,
    title: "An example's protobuf pin conflicts with the core onnx requirement",
    url: issue(IANVS, 735),
    outcome: "Open",
  },
];

export const allContributions = upstream.flatMap((p) =>
  p.contributions.map((c) => ({ ...c, project: p.name, projectUrl: p.url })),
);

export const mergedContributions = allContributions
  .filter((c) => c.state === "merged")
  .sort((a, b) => b.date.localeCompare(a.date));

export const mergedCount = mergedContributions.length;
export const openCount = allContributions.filter((c) => c.state === "open").length;
export const projectCount = upstream.length;

/** Projects with at least one merged contribution. Used wherever the claim is
 *  "merged into N projects" — open work does not count toward it. */
export const mergedProjects = upstream.filter((p) =>
  p.contributions.some((c) => c.state === "merged"),
);
export const mergedProjectCount = mergedProjects.length;

/** Projects with work in review and nothing merged yet. */
export const reviewOnlyProjects = upstream.filter((p) =>
  p.contributions.every((c) => c.state === "open"),
);

/**
 * Projects with merged work, joined for prose: "Celery, OpenTelemetry,
 * Strawberry GraphQL and Litestar". Sentences that name the projects read from
 * this rather than spelling them out, so adding an entry above updates every
 * one of them.
 */
export const mergedProjectNames: string = (() => {
  const names = mergedProjects.map((p) => p.name);
  const last = names.pop() ?? "";
  return names.length > 0 ? `${names.join(", ")} and ${last}` : last;
})();

const SMALL_NUMBERS = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
] as const;

/** Spells small counts out for prose ("four pull requests"), numerals past ten. */
export function spell(n: number, capitalise = false): string {
  const word = SMALL_NUMBERS[n] ?? String(n);
  return capitalise ? word.charAt(0).toUpperCase() + word.slice(1) : word;
}

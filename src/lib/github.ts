import raw from "@/content/github-stats.json";

/**
 * GitHub data, read from the build-time snapshot.
 *
 * scripts/fetch-github-stats.mjs writes src/content/github-stats.json, and a
 * scheduled workflow refreshes and commits it every day. Everything the site
 * shows about GitHub — the activity figures and the contribution graph —
 * comes from that one file, so no two sections can disagree
 * and nothing depends on GitHub answering at build time.
 *
 * This replaced a REST call made during `next build`. Unauthenticated, that
 * call shares a 60-requests-an-hour limit with every other build on the same
 * host IP, so it quietly fell back to a hard-coded list of repositories from
 * months earlier — one of the reasons the page stopped looking current.
 */

export interface Repo {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
  /** ISO timestamp of the last push. */
  updated: string;
}

export type Language = { name: string; color: string; percent: number };
export type Day = { date: string; count: number; level: number };
export type Streak = { days: number; start: string | null; end: string | null };

export interface Snapshot {
  ok: boolean;
  generatedAt: string | null;
  login: string;
  stats: {
    followers: number;
    publicRepos: number;
    stars: number;
    commits: number;
    pullRequests: number;
    issues: number;
    reviews: number;
    /** Contributions to private repositories — counted, but not itemised. */
    private?: number;
  };
  languages: Language[];
  repos?: {
    source: "pinned" | "recent";
    featured: Repo[];
    recent: Repo[];
  };
  contributions: {
    total: number;
    lastYear?: number;
    currentStreak: Streak;
    longestStreak: Streak;
    calendar: Day[];
  };
}

// Declared rather than inferred. Inferring from the JSON ties the types to
// whatever that file happens to contain — an empty fallback snapshot gives
// `never[]` for the arrays and every consumer stops compiling.
export const snapshot = raw as unknown as Snapshot;

/** "8 Dec 2026". Fixed to en-GB so the server and every visitor agree. */
export function formatSnapshotDate(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

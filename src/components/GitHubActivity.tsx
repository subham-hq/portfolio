import { Facts } from "@/components/primitives";
import { formatSnapshotDate, snapshot as data } from "@/lib/github";

/**
 * GitHub activity, rendered from the build-time snapshot.
 *
 * scripts/fetch-github-stats.mjs writes src/content/github-stats.json and a
 * scheduled workflow refreshes it daily, so everything below is static
 * markup: no browser request to GitHub, no third-party image, nothing that
 * can be down.
 */

const nf = new Intl.NumberFormat("en-US");

function formatSpan(start: string | null, end: string | null): string {
  if (!start || !end) return "";
  const opts: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  };
  const from = new Date(start).toLocaleDateString("en-GB", opts);
  const to = new Date(end).toLocaleDateString("en-GB", opts);
  return from === to ? from : `${from} – ${to}`;
}

export function GitHubFacts() {
  if (!data.ok) return null;
  const c = data.contributions;
  const languages = data.languages.filter((l) => l.name !== "Other").slice(0, 5);

  const contributions =
    `${nf.format(c.lastYear ?? c.total)} in the last year` +
    (data.stats.private
      ? `, ${nf.format(data.stats.private)} of them in private repositories`
      : "");

  return (
    <Facts
      items={[
        { key: "Contributions", value: contributions },
        { key: "Public repositories", value: nf.format(data.stats.publicRepos) },
        {
          key: "Languages",
          value: languages.map((l) => `${l.name} ${l.percent.toFixed(0)}%`).join(", "),
        },
        {
          key: "Longest streak",
          value: `${nf.format(c.longestStreak.days)} days, ${formatSpan(c.longestStreak.start, c.longestStreak.end)}`,
        },
      ]}
    />
  );
}

const CELL = 10;
const GAP = 3;
const STEP = CELL + GAP;
/** Opacity of the text colour for each of GitHub's five levels. */
const LEVEL_OPACITY = [0.08, 0.28, 0.5, 0.75, 1];

export function ContributionGraph() {
  const days = data.contributions.calendar;
  const first = days[0];
  if (!data.ok || !first) return null;

  // Pad the front so the first column starts on a Sunday and each column is a
  // real week.
  const offset = new Date(`${first.date}T00:00:00Z`).getUTCDay();
  const columns = Math.ceil((offset + days.length) / 7);
  const width = columns * STEP - GAP;
  const height = 7 * STEP - GAP + 16;

  // Month labels at least three columns apart, so short months never collide.
  const months: { label: string; x: number }[] = [];
  let lastMonth = "";
  let lastColumn = Number.NEGATIVE_INFINITY;
  days.forEach((day, i) => {
    const month = day.date.slice(0, 7);
    if (month === lastMonth) return;
    lastMonth = month;
    const column = Math.floor((i + offset) / 7);
    if (column - lastColumn < 3) return;
    lastColumn = column;
    months.push({
      label: new Date(`${day.date}T00:00:00Z`).toLocaleDateString("en-GB", {
        month: "short",
        timeZone: "UTC",
      }),
      x: column * STEP,
    });
  });

  const total = nf.format(data.contributions.lastYear ?? data.contributions.total);

  return (
    <figure className="m-0">
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full min-w-[36rem]"
          role="img"
          aria-label={`${total} contributions in the last year, shown as one square per day.`}
        >
          {months.map((month) => (
            <text
              key={`${month.label}-${month.x}`}
              x={month.x}
              y={9}
              style={{ fill: "var(--faint)", fontSize: 9 }}
            >
              {month.label}
            </text>
          ))}
          {days.map((day, i) => {
            const index = i + offset;
            return (
              <rect
                key={day.date}
                x={Math.floor(index / 7) * STEP}
                y={(index % 7) * STEP + 16}
                width={CELL}
                height={CELL}
                rx={2}
                style={{
                  fill: "var(--fg)",
                  fillOpacity: LEVEL_OPACITY[day.level] ?? 1,
                }}
              >
                <title>{`${day.count} on ${day.date}`}</title>
              </rect>
            );
          })}
        </svg>
      </div>
      <figcaption className="mt-3 text-sm text-faint">
        One square per day. From the GitHub API, refreshed daily; this snapshot is from{" "}
        {formatSnapshotDate(data.generatedAt)}.
      </figcaption>
    </figure>
  );
}

import { Facts } from "@/components/primitives";
import { formatSnapshotDate, snapshot as data } from "@/lib/github";
import { formatMonth } from "@/lib/utils";

/**
 * GitHub activity, rendered from the build-time snapshot.
 *
 * scripts/fetch-github-stats.mjs writes src/content/github-stats.json and a
 * scheduled workflow refreshes it daily, so everything below is static
 * markup: no browser request to GitHub, no third-party image, nothing that
 * can be down.
 */

const nf = new Intl.NumberFormat("en-US");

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
      ]}
    />
  );
}

const CELL = 10;
const GAP = 3;
const STEP = CELL + GAP;
/** Room above the squares for the month labels. */
const TOP = 18;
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
  const height = 7 * STEP - GAP + TOP;

  // Each month is labelled above the week it starts in. The year opens and
  // closes on a part month, so a label needs three clear columns after it:
  // that drops the stub, not the full month beside it.
  const starts = days.flatMap((day, i) => {
    const month = day.date.slice(0, 7);
    return month === days[i - 1]?.date.slice(0, 7)
      ? []
      : [{ month, column: Math.floor((i + offset) / 7) }];
  });
  const months = starts.filter(
    ({ column }, i) => (starts[i + 1]?.column ?? columns) - column >= 3,
  );

  const total = nf.format(data.contributions.lastYear ?? data.contributions.total);

  return (
    <figure className="m-0">
      {/* Right-to-left, so that where the graph is wider than the screen it opens
          on the latest weeks and scrolls back in time. */}
      <div className="overflow-x-auto [direction:rtl]">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full min-w-[36rem] [direction:ltr]"
          role="img"
          aria-label={`${total} contributions in the last year, shown as one square per day.`}
        >
          {months.map(({ month, column }) => (
            <text
              key={month}
              x={column * STEP}
              y={10}
              style={{ fill: "var(--faint)", fontSize: 11 }}
            >
              {formatMonth(month).slice(0, 3)}
            </text>
          ))}
          {days.map((day, i) => {
            const index = i + offset;
            return (
              <rect
                key={day.date}
                x={Math.floor(index / 7) * STEP}
                y={(index % 7) * STEP + TOP}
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

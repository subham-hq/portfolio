import type { Metadata } from "next";
import { ContributionGraph, GitHubFacts } from "@/components/GitHubActivity";
import { ExternalLink, Meta, PageHeader, Row, Section } from "@/components/primitives";
import {
  mergedCount,
  mergedProjectCount,
  mergedProjectNames,
  mergedProjects,
  openCount,
  reportedIssues,
  spell,
  upstream,
  type Contribution,
} from "@/content/open-source";
import { githubUser, links } from "@/content/site";
import { formatDay } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Open source",
  description:
    `Upstream contributions by Subham Bhattacharya — ${mergedCount} merged pull requests ` +
    `in ${mergedProjectNames}, ${openCount} more in review.`,
  alternates: { canonical: "/open-source" },
};

/**
 * Merged work first, each with the defect, the fix and why it mattered. Open
 * pull requests are listed separately and never counted with merged ones:
 * overstating by one row would cost the credibility of every other row.
 */
function MergedEntry({ contribution: c }: { contribution: Contribution }) {
  return (
    <Row aside={formatDay(c.date)}>
      <h4 className="font-medium">
        <ExternalLink href={c.url} className="link">
          {c.title}
        </ExternalLink>
      </h4>
      <Meta
        items={[
          `#${c.number}`,
          c.closes ? (
            <span key="closes">
              Closes{" "}
              <ExternalLink href={c.closes.url} className="link">
                {c.closes.label}
              </ExternalLink>
            </span>
          ) : null,
          c.release ? (
            <ExternalLink key="release" href={c.release.url} className="link">
              {`Released in ${c.release.label}`}
            </ExternalLink>
          ) : null,
          c.advisory ? (
            <ExternalLink key="advisory" href={c.advisory.url} className="link">
              {`Security advisory ${c.advisory.label}`}
            </ExternalLink>
          ) : null,
        ]}
      />
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{c.detail}</p>
      <Meta className="mt-2" items={c.tags} />
    </Row>
  );
}

export default function OpenSourcePage() {
  const inReview = upstream
    .map((p) => ({ ...p, open: p.contributions.filter((c) => c.state === "open") }))
    .filter((p) => p.open.length > 0);

  return (
    <div className="page">
      <PageHeader
        title="Open source"
        lede={
          `${spell(mergedCount, true)} pull requests merged into ${mergedProjectNames}, and ` +
          `${openCount} more in review. Each merged change below says what was wrong, what ` +
          "changed, and why it mattered."
        }
      />

      <Section
        title="Merged"
        action={
          <span className="text-sm text-faint">
            {mergedCount} pull requests · {mergedProjectCount} projects
          </span>
        }
      >
        <div className="space-y-14">
          {mergedProjects.map((project) => (
            <div key={project.id}>
              <h3 className="font-semibold">
                <ExternalLink href={project.url} className="link">
                  {project.name}
                </ExternalLink>
              </h3>
              <p className="mt-1 max-w-[38rem] text-[0.9375rem] leading-relaxed text-muted">
                {project.blurb}
              </p>
              <div className="mt-6 space-y-8">
                {project.contributions
                  .filter((c) => c.state === "merged")
                  .map((c) => (
                    <MergedEntry key={c.number} contribution={c} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="In review"
        action={<span className="text-sm text-faint">{openCount} open</span>}
      >
        <p className="mb-6 max-w-[38rem] text-[0.9375rem] leading-relaxed text-muted">
          Open pull requests, listed so the record is complete. None of them count toward
          the figures above until a maintainer merges them.
        </p>
        <div className="space-y-6">
          {inReview.map((project) => (
            <Row key={project.id} aside={<span className="text-fg">{project.name}</span>}>
              <ul className="space-y-1.5">
                {project.open.map((c) => (
                  <li key={c.number} className="text-[0.9375rem] leading-relaxed">
                    <ExternalLink href={c.url} className="link">
                      {c.title}
                    </ExternalLink>{" "}
                    <span className="text-sm whitespace-nowrap text-faint">
                      #{c.number} · opened {formatDay(c.date)}
                    </span>
                  </li>
                ))}
              </ul>
            </Row>
          ))}
        </div>
      </Section>

      <Section title="Issues reported">
        <div className="space-y-5">
          {reportedIssues.map((issue) => (
            <Row key={`${issue.project}-${issue.number}`} aside={issue.project}>
              <ExternalLink href={issue.url} className="link text-[0.9375rem]">
                {issue.title}
              </ExternalLink>
              <Meta items={[`#${issue.number}`, issue.outcome]} />
            </Row>
          ))}
        </div>
      </Section>

      <Section
        title="GitHub activity"
        action={
          <ExternalLink href={links.github} className="text-sm text-muted hover:text-fg">
            {githubUser}
          </ExternalLink>
        }
      >
        <GitHubFacts />
        <div className="mt-8">
          <ContributionGraph />
        </div>
      </Section>
    </div>
  );
}

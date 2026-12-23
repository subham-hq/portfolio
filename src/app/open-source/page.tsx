import type { Metadata } from "next";
import { ContributionGraph, GitHubFacts } from "@/components/GitHubActivity";
import {
  ExternalLink,
  Meta,
  PageHeader,
  Prose,
  Row,
  Section,
  Topic,
} from "@/components/primitives";
import {
  mergedCount,
  mergedProjectCount,
  mergedProjectNames,
  mergedProjects,
  openCount,
  openProjects,
  reportedIssues,
  spell,
  type MergedContribution,
} from "@/content/open-source";
import { githubUser, links } from "@/content/site";
import { formatDay } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Open source",
  description:
    `${spell(mergedCount, true)} pull requests merged into ${mergedProjectNames}, and ` +
    `${openCount} more in review: what was wrong, the fix and the evidence.`,
  alternates: { canonical: "/open-source" },
};

function MergedEntry({ contribution: c }: { contribution: MergedContribution }) {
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
            <ExternalLink key="closes" href={c.closes.url} className="link">
              {`Closes ${c.closes.label}`}
            </ExternalLink>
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
      <Prose
        paragraphs={c.detail}
        className="mt-2 text-[0.9375rem] leading-relaxed text-muted"
      />
    </Row>
  );
}

/** Pull requests or issues listed by title, each with a note on where it stands. */
function TitleList({
  items,
}: {
  items: { number: number; title: string; url: string; note: string }[];
}) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li key={item.number}>
          <ExternalLink href={item.url} className="link text-[0.9375rem]">
            {item.title}
          </ExternalLink>
          <Meta items={[`#${item.number}`, item.note]} />
        </li>
      ))}
    </ul>
  );
}

/** Merged work first, explained. Open work is listed apart from it, by title. */
export default function OpenSourcePage() {
  return (
    <div className="page">
      <PageHeader
        title="Open source"
        lede={
          `${spell(mergedCount, true)} pull requests merged into ${mergedProjectNames}, and ` +
          `${openCount} more in review. Each merged change below says what was wrong, then ` +
          "what fixed it."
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
              <div className="mt-6 space-y-10">
                {project.contributions.map((c) => (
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
        <div className="space-y-8">
          {openProjects.map((project) => (
            <Topic key={project.id} title={project.name}>
              <TitleList
                items={project.contributions.map((c) => ({
                  ...c,
                  note: `opened ${formatDay(c.date)}`,
                }))}
              />
            </Topic>
          ))}
        </div>
      </Section>

      <Section title="Issues reported">
        <div className="space-y-8">
          {reportedIssues.map(({ project, issues }) => (
            <Topic key={project} title={project}>
              <TitleList items={issues.map((i) => ({ ...i, note: i.outcome }))} />
            </Topic>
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

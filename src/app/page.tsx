import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Arrow,
  DashList,
  ExternalLink,
  Meta,
  MoreLink,
  Row,
  Section,
} from "@/components/primitives";
import {
  mergedContributions,
  mergedCount,
  mergedProjectNames,
  openCount,
  spell,
} from "@/content/open-source";
import { featuredProjects } from "@/content/projects";
import {
  academicRecord,
  currentRole,
  earlierHistory,
  workHistory,
} from "@/content/records";
import { bio, links, person, resume } from "@/content/site";
import { formatMonth, formatRange } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/**
 * The home page is a one-page CV: who, what they do now, the evidence, and how
 * to get in touch. Each section links to the page that has the full version.
 */
export default function HomePage() {
  const hackathon = workHistory.find((e) => e.id === "sih");
  const earlier = earlierHistory[0];

  return (
    <div className="page">
      {/* ── Intro ─────────────────────────────────────────────────────────── */}
      <section className="pt-10 sm:pt-16">
        <Image
          src="/portrait-400.jpg"
          alt={`Portrait of ${person.name}`}
          width={400}
          height={400}
          sizes="64px"
          priority
          className="size-16 rounded-full object-cover"
        />
        <h1 className="mt-6 max-w-[22ch] text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.022em] sm:text-[2.125rem]">
          {bio.headline}
        </h1>
        <p className="mt-4 max-w-[38rem] text-[1.0625rem] leading-relaxed text-muted">
          {bio.lede}
        </p>

        <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.9375rem]">
          <li>
            <a
              href={resume.href}
              download={resume.filename}
              className="link inline-flex items-center gap-1"
            >
              Résumé
              <Arrow direction="down" className="text-faint" />
            </a>
          </li>
          <li>
            <ExternalLink href={links.github} className="link">
              GitHub
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={links.linkedin} className="link">
              LinkedIn
            </ExternalLink>
          </li>
          <li>
            <a href={links.email} className="link">
              {person.email}
            </a>
          </li>
        </ul>
      </section>

      {/* ── Experience ────────────────────────────────────────────────────── */}
      <Section
        title="Experience"
        action={<MoreLink href="/experience">Full history</MoreLink>}
      >
        <div className="space-y-10">
          <Row aside={formatRange(currentRole.start, currentRole.end)}>
            <h3 className="font-medium">
              {currentRole.title},{" "}
              <ExternalLink href={person.companyUrl} className="link">
                {person.company}
              </ExternalLink>
            </h3>
            <Meta items={[person.companyLegal, currentRole.location]} />
            <DashList
              items={currentRole.points.slice(0, 4)}
              className="mt-3 text-[0.9375rem] leading-relaxed text-muted"
            />
          </Row>

          {hackathon ? (
            <Row aside={formatRange(hackathon.start, hackathon.end)}>
              <h3 className="font-medium">{hackathon.title}</h3>
              <Meta items={[hackathon.org]} />
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                {hackathon.points[0]}{" "}
                <Link href="/projects/postmark" className="link text-fg">
                  Case study
                </Link>
              </p>
            </Row>
          ) : null}

          {earlier ? (
            <Row aside={formatRange(earlier.start, earlier.end)}>
              <h3 className="font-medium">Before software</h3>
              <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">
                {earlier.summary}
              </p>
            </Row>
          ) : null}
        </div>
      </Section>

      {/* ── Open source ───────────────────────────────────────────────────── */}
      <Section
        title="Open source"
        action={<MoreLink href="/open-source">All contributions</MoreLink>}
      >
        <p className="mb-6 max-w-[38rem] text-[0.9375rem] leading-relaxed text-muted">
          {spell(mergedCount, true)} pull requests merged into {mergedProjectNames}, each
          reviewed by the project&apos;s maintainers. {openCount} more are in review.
        </p>
        <ol className="space-y-5">
          {mergedContributions.map((c) => (
            <li key={c.url}>
              <Row aside={formatMonth(c.date.slice(0, 7))}>
                <ExternalLink href={c.url} className="link">
                  {c.title}
                </ExternalLink>
                <Meta
                  items={[
                    `${c.project} #${c.number}`,
                    c.advisory ? (
                      <ExternalLink key="advisory" href={c.advisory.url} className="link">
                        Security advisory
                      </ExternalLink>
                    ) : null,
                    c.release ? `Released in ${c.release.label}` : null,
                  ]}
                />
              </Row>
            </li>
          ))}
        </ol>
      </Section>

      {/* ── Projects ──────────────────────────────────────────────────────── */}
      <Section
        title="Projects"
        action={<MoreLink href="/projects">All projects</MoreLink>}
      >
        <ul className="space-y-8">
          {featuredProjects.map((project) => (
            <li key={project.slug}>
              <Row aside={project.year}>
                <h3 className="font-medium">
                  <Link href={`/projects/${project.slug}`} className="link">
                    {project.name}
                  </Link>
                </h3>
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">
                  {project.summary}
                </p>
                <Meta className="mt-1" items={project.stack.slice(0, 5)} />
              </Row>
            </li>
          ))}
        </ul>
      </Section>

      {/* ── Education ─────────────────────────────────────────────────────── */}
      <Section title="Education">
        <Row aside={academicRecord.span}>
          <h3 className="font-medium">{academicRecord.programme}</h3>
          <p className="text-[0.9375rem] text-muted">{academicRecord.institution}</p>
          <Meta
            className="mt-1"
            items={[
              `${academicRecord.gpaScope} ${academicRecord.gpa}`,
              "Online, alongside work",
              <ExternalLink key="sheet" href={academicRecord.gradeSheet} className="link">
                Grade sheet
              </ExternalLink>,
            ]}
          />
        </Row>
      </Section>

      {/* ── Contact ───────────────────────────────────────────────────────── */}
      <Section title="Contact">
        <p className="max-w-[38rem] text-[0.9375rem] leading-relaxed text-muted">
          Email is the best way to reach me:{" "}
          <a href={links.email} className="link text-fg">
            {person.email}
          </a>
          . I usually reply within a day. You can also{" "}
          <Link href="/contact" className="link text-fg">
            send a message here
          </Link>{" "}
          or{" "}
          <ExternalLink href={links.cal} className="link text-fg">
            book a call
          </ExternalLink>
          .
        </p>
      </Section>
    </div>
  );
}

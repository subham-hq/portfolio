import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Meta, PageHeader, Row, Section } from "@/components/primitives";
import { STATUS_LABEL, studyProjects, systemProjects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Backend projects: a multi-tenant ordering SaaS, an email threat detection service " +
    "and an async crawler, each with its problem, approach and trade-offs.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="page">
      <PageHeader
        title="Projects"
        lede={
          <>
            Each system comes with a write-up of its problem, approach and trade-offs.
            Work for my employer is private, so it is described under{" "}
            <Link href="/experience" className="link text-fg">
              Experience
            </Link>
            .
          </>
        }
      />

      <Section title="Systems">
        <ul className="space-y-9">
          {systemProjects.map((project) => (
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
                <Meta
                  items={[
                    STATUS_LABEL[project.status],
                    project.statusNote,
                    project.live ? (
                      <ExternalLink key="live" href={project.live} className="link">
                        Live
                      </ExternalLink>
                    ) : null,
                    project.repo ? (
                      <ExternalLink key="repo" href={project.repo} className="link">
                        Source
                      </ExternalLink>
                    ) : null,
                  ]}
                />
              </Row>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Study repositories">
        <ul className="space-y-6">
          {studyProjects.map((project) => (
            <li key={project.slug}>
              <Row aside={project.year}>
                <h3 className="font-medium">
                  {project.repo ? (
                    <ExternalLink href={project.repo} className="link">
                      {project.name}
                    </ExternalLink>
                  ) : (
                    project.name
                  )}
                </h3>
                <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">
                  {project.summary}
                </p>
                {project.status === "archived" ? (
                  <Meta items={[STATUS_LABEL.archived]} />
                ) : null}
              </Row>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

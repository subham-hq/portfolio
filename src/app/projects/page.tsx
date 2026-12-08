import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Meta, PageHeader, Row, Section } from "@/components/primitives";
import { studyProjects, systemProjects } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Backend projects by Subham Bhattacharya — a live multi-tenant ordering SaaS, an " +
    "email threat detection service, an async crawler, and the study repositories " +
    "underneath them.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="page">
      <PageHeader
        title="Projects"
        lede={
          "Systems I designed and can defend in detail, each with a write-up of the " +
          "problem, the approach and the trade-offs. Below them, the study repositories: " +
          "deliberate practice, labelled as such. Work for my employer is private and " +
          "described on the experience page."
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
                    project.status === "active" ? "In progress" : "Shipped",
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
                <Meta
                  className="mt-1"
                  items={[
                    ...project.stack.slice(0, 4),
                    project.status === "archived" ? "Archived" : null,
                  ]}
                />
              </Row>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}

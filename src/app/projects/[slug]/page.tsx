import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { StateMachine } from "@/components/StateMachine";
import { VideoEmbed } from "@/components/VideoEmbed";
import { Arrow, Button, Facts, Meta, Prose, Section } from "@/components/primitives";
import { getProject, systemProjects } from "@/content/projects";

type Params = { params: Promise<{ slug: string }> };

/**
 * Case studies exist for the systems only. A study repository has no design
 * trade-offs to write up, so the projects list links those straight to GitHub,
 * and public/_redirects sends their old URLs there too.
 */
export function generateStaticParams() {
  return systemProjects.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Not found" };
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.name, description: project.summary },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.kind !== "system") notFound();

  const index = systemProjects.findIndex((p) => p.slug === project.slug);
  const next = systemProjects[(index + 1) % systemProjects.length];

  const links = [
    project.live ? { label: "Live", href: project.live } : null,
    project.repo ? { label: "Source", href: project.repo } : null,
    project.video ? null : project.demo ? { label: "Demo", href: project.demo } : null,
    ...(project.links ?? []),
  ].filter((l): l is { label: string; href: string } => l !== null);

  return (
    <article className="page">
      <header className="pt-10 sm:pt-16">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-fg"
        >
          <Arrow direction="left" />
          Projects
        </Link>
        <h1 className="mt-6 text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.022em] sm:text-[2rem]">
          {project.name}
        </h1>
        <p className="mt-3 max-w-[38rem] text-[1.0625rem] leading-relaxed text-muted">
          {project.summary}
        </p>
        <Meta
          className="mt-3"
          items={[
            project.year,
            project.status === "active" ? "In progress" : "Shipped",
            project.statusNote,
          ]}
        />

        {links.length > 0 ? (
          <div className="mt-6 flex flex-wrap gap-2">
            {links.map((l, i) => (
              <Button
                key={l.href}
                href={l.href}
                external
                variant={i === 0 ? "primary" : "secondary"}
              >
                {l.label}
              </Button>
            ))}
          </div>
        ) : null}
        {!project.repo && project.repoNote ? (
          <p className="mt-4 text-sm text-faint">{project.repoNote}</p>
        ) : null}
      </header>

      <Prose paragraphs={[project.overview]} className="mt-10 max-w-[40rem]" />

      {project.video ? (
        <Section title="Demo">
          <VideoEmbed
            id={project.video.id}
            title={project.video.title}
            caption={project.video.caption}
          />
        </Section>
      ) : null}

      <Section title="At a glance">
        <Facts
          items={[
            { key: "Stack", value: project.stack.join(", ") },
            ...(project.facts ?? []),
          ]}
        />
      </Section>

      {/* The lifecycle diagram is specific to this system. */}
      {project.slug === "orderflow" ? (
        <Section title="Order lifecycle">
          <StateMachine />
        </Section>
      ) : null}

      {project.sections.map((section) => (
        <Section key={section.heading} title={section.heading}>
          <Prose paragraphs={section.body} className="max-w-[40rem]" />
        </Section>
      ))}

      {next && next.slug !== project.slug ? (
        <nav
          aria-label="More projects"
          className="no-print mt-20 flex items-baseline justify-between gap-4 border-t border-rule pt-6 text-sm"
        >
          <Link href="/projects" className="text-muted transition-colors hover:text-fg">
            All projects
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="inline-flex items-center gap-1 text-right font-medium"
          >
            <span className="text-faint font-normal">Next:</span> {next.name}
            <Arrow />
          </Link>
        </nav>
      ) : null}
    </article>
  );
}

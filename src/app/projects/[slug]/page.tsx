import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";

import { StateMachine } from "@/components/StateMachine";
import { VideoEmbed } from "@/components/VideoEmbed";
import {
  Arrow,
  Button,
  Facts,
  Meta,
  Prose,
  Section,
  Topic,
} from "@/components/primitives";
import {
  getProject,
  STATUS_LABEL,
  systemProjects,
  type ProjectScreenshot,
} from "@/content/projects";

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

/** The capture that matches the reader's theme. The other one is not displayed,
 *  so with lazy loading it is never downloaded. */
function Screenshot({ shot }: { shot: ProjectScreenshot }) {
  return (
    <figure className="mt-10">
      {(["light", "dark"] as const).map((theme) => (
        <Image
          key={theme}
          src={shot[theme]}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          className={`${theme}-only h-auto w-full rounded-lg border border-rule`}
        />
      ))}
      <figcaption className="mt-3 text-sm text-faint">{shot.caption}</figcaption>
    </figure>
  );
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
          {/* A domain name is one long word; let it break before the dot. */}
          {project.name.split(/(?=\.)/).map((part) => (
            <Fragment key={part}>
              <wbr />
              {part}
            </Fragment>
          ))}
        </h1>
        <p className="mt-3 max-w-[38rem] text-[1.0625rem] leading-relaxed text-muted">
          {project.summary}
        </p>
        <Meta
          className="mt-3"
          items={[project.year, STATUS_LABEL[project.status], project.statusNote]}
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
        {project.note ? <p className="mt-4 text-sm text-faint">{project.note}</p> : null}
      </header>

      <Prose paragraphs={[project.overview]} className="mt-10 max-w-[40rem]" />

      {project.screenshot ? <Screenshot shot={project.screenshot} /> : null}

      {project.video ? (
        <Section title="Demo">
          <VideoEmbed id={project.video.id} title={project.video.title} />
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

      <Section title="Case study">
        <div className="space-y-12">
          {project.sections.map((section) => (
            <Topic key={section.heading} title={section.heading}>
              <Prose paragraphs={section.body} />
            </Topic>
          ))}
        </div>
      </Section>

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

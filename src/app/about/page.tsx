import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  DashList,
  ExternalLink,
  Facts,
  Meta,
  Prose,
  Row,
  Section,
} from "@/components/primitives";
import {
  academicRecord,
  credentials,
  educationHistory,
  languages,
  recognition,
  skills,
  type Depth,
} from "@/content/records";
import { approach, bio, now, person } from "@/content/site";
import { formatMonth, formatRange } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: bio.short,
  alternates: { canonical: "/about" },
};

/** Declared depth, defined once here and in the legend the reader sees. */
const DEPTHS: { depth: Depth; label: string }[] = [
  { depth: "core", label: "Core" },
  { depth: "proficient", label: "Proficient" },
  { depth: "working", label: "Working" },
];

export default function AboutPage() {
  const degree = educationHistory.find((e) => e.id === "bits");
  const school = educationHistory.find((e) => e.id === "school");

  return (
    <div className="page">
      <header className="pt-10 sm:pt-16">
        <Image
          src="/portrait-400.jpg"
          alt={`Portrait of ${person.name}`}
          width={400}
          height={400}
          sizes="(min-width: 640px) 176px, 144px"
          priority
          className="w-36 rounded-xl sm:w-44"
        />
        <h1 className="mt-8 text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.022em] sm:text-[2rem]">
          About
        </h1>
      </header>

      <Prose paragraphs={bio.long} className="mt-4 max-w-[40rem] text-[1.0625rem]" />

      {/* ── How I work ────────────────────────────────────────────────────── */}
      <Section title="How I work">
        <p className="mb-6 font-medium">{approach.heading}</p>
        <div className="space-y-6">
          {approach.items.map((item) => (
            <Row key={item.title} aside={<span className="text-fg">{item.title}</span>}>
              <p className="text-[0.9375rem] leading-relaxed text-muted">{item.body}</p>
            </Row>
          ))}
        </div>
      </Section>

      {/* ── Now ───────────────────────────────────────────────────────────── */}
      <Section
        title="Now"
        action={
          <span className="text-sm text-faint">Updated {formatMonth(now.updated)}</span>
        }
      >
        <div className="space-y-4">
          {now.entries.map((entry) => (
            <Row key={entry.key} aside={entry.key}>
              <p className="text-[0.9375rem]">{entry.label}</p>
              <Meta items={[entry.detail]} />
            </Row>
          ))}
        </div>
      </Section>

      {/* ── Skills ────────────────────────────────────────────────────────── */}
      <Section id="skills" title="Skills">
        <p className="mb-8 max-w-[38rem] text-[0.9375rem] leading-relaxed text-muted">
          Depth is declared rather than drawn as a bar.{" "}
          <span className="text-fg">Core</span>: I can defend design decisions in it under
          questioning. <span className="text-fg">Proficient</span>: I build with it
          unaided and know where I am weak. <span className="text-fg">Working</span>: I
          get things done with the documentation open.
        </p>
        <div className="space-y-8">
          {skills.map((group) => (
            <Row key={group.group} aside={<span className="text-fg">{group.group}</span>}>
              <p className="mb-2 text-sm text-faint">{group.note}</p>
              <dl className="space-y-1.5">
                {DEPTHS.map(({ depth, label }) => {
                  const items = group.items.filter((i) => i.depth === depth);
                  if (items.length === 0) return null;
                  return (
                    <div
                      key={depth}
                      className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-3"
                    >
                      <dt className="text-sm leading-relaxed text-faint">{label}</dt>
                      <dd className="text-[0.9375rem] leading-relaxed">
                        {items.map((i) => i.name).join(", ")}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </Row>
          ))}
        </div>
      </Section>

      {/* ── Education ─────────────────────────────────────────────────────── */}
      <Section id="education" title="Education">
        <div className="space-y-8">
          <Row aside={academicRecord.span}>
            <h3 className="font-medium">{academicRecord.programme}</h3>
            <p className="text-[0.9375rem] text-muted">{academicRecord.institution}</p>
            <Meta
              items={[
                `${academicRecord.gpaScope} ${academicRecord.gpa}`,
                academicRecord.mode,
                <ExternalLink
                  key="sheet"
                  href={academicRecord.gradeSheet}
                  className="link"
                >
                  Official grade sheet
                </ExternalLink>,
              ]}
            />
            {degree ? (
              <DashList
                items={degree.points.filter((p) => !p.startsWith("CGPA"))}
                className="mt-3 text-[0.9375rem] leading-relaxed text-muted"
              />
            ) : null}
          </Row>

          {school ? (
            <Row aside={formatRange(school.start, school.end)}>
              <h3 className="font-medium">{school.title}</h3>
              <p className="text-[0.9375rem] text-muted">{school.org}</p>
            </Row>
          ) : null}
        </div>
      </Section>

      {/* ── Certifications ────────────────────────────────────────────────── */}
      <Section id="certifications" title="Certifications">
        <div className="space-y-4">
          {credentials.map((c) => (
            <Row key={c.title} aside={formatMonth(c.issued)}>
              <p className="text-[0.9375rem]">
                {c.url ? (
                  <ExternalLink href={c.url} className="link">
                    {c.title}
                  </ExternalLink>
                ) : (
                  c.title
                )}
              </p>
              <Meta
                items={[
                  c.issuer,
                  c.grade ? `Grade ${c.grade}` : null,
                  !c.url && c.credentialId ? `Credential ID ${c.credentialId}` : null,
                ]}
              />
            </Row>
          ))}
        </div>
      </Section>

      {/* ── Recognition ───────────────────────────────────────────────────── */}
      <Section title="Recognition">
        <div className="space-y-6">
          {recognition.map((r) => (
            <Row key={r.title} aside={formatMonth(r.date)}>
              <p className="text-[0.9375rem]">
                {r.url?.startsWith("http") ? (
                  <ExternalLink href={r.url} className="link">
                    {r.title}
                  </ExternalLink>
                ) : r.url ? (
                  <Link href={r.url} className="link">
                    {r.title}
                  </Link>
                ) : (
                  r.title
                )}
              </p>
              <Meta items={[r.by, r.ref]} />
              <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">
                {r.detail}
              </p>
            </Row>
          ))}
        </div>
      </Section>

      {/* ── Languages ─────────────────────────────────────────────────────── */}
      <Section title="Languages">
        <Facts items={languages.map((l) => ({ key: l.name, value: l.level }))} />
      </Section>
    </div>
  );
}

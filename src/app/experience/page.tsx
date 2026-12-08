import type { Metadata } from "next";
import Link from "next/link";
import {
  DashList,
  ExternalLink,
  Meta,
  MoreLink,
  PageHeader,
  Row,
  Section,
} from "@/components/primitives";
import { mergedProjectNames } from "@/content/open-source";
import { currentRole, earlierHistory, impact, workHistory } from "@/content/records";
import { person } from "@/content/site";
import { durationLabel, formatRange } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Experience",
  description:
    `${person.name} — ${person.position} at ${person.company} (${person.companyLegal}), ` +
    "building the meter-compatibility chatbot, finance integrations and product " +
    `configurator; open-source fixes merged in ${mergedProjectNames}.`,
  alternates: { canonical: "/experience" },
};

const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function ExperiencePage() {
  const oss = workHistory.find((e) => e.id === "oss");
  const hackathon = workHistory.find((e) => e.id === "sih");

  return (
    <div className="page">
      <PageHeader
        title="Experience"
        lede={
          `${person.position} at ${person.company} since October 2026, across three live ` +
          "codebases. Alongside it, open source and a hackathon team I led. Every number " +
          "below was measured on a fixed test set, not estimated."
        }
      />

      {/* ── Current role ──────────────────────────────────────────────────── */}
      <Section
        title={`${person.company} (${person.companyLegal})`}
        action={
          <span className="text-sm text-faint">
            {durationLabel(currentRole.start, currentRole.end)}
          </span>
        }
      >
        <div className="space-y-10">
          <Row aside={formatRange(currentRole.start, currentRole.end)}>
            <h3 className="font-medium">
              {currentRole.title},{" "}
              <ExternalLink href={person.companyUrl} className="link">
                {person.company}
              </ExternalLink>
            </h3>
            <Meta items={[currentRole.location]} />
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
              {currentRole.summary}
            </p>
            <Meta className="mt-2" items={currentRole.tags ?? []} />
          </Row>

          <Row aside="Results">
            <table className="w-full text-[0.9375rem]">
              <thead>
                <tr className="text-left text-sm text-faint">
                  <th scope="col" className="pb-2 font-normal">
                    Measure
                  </th>
                  <th scope="col" className="pb-2 pl-4 text-right font-normal">
                    Before
                  </th>
                  <th scope="col" className="pb-2 pl-4 text-right font-normal">
                    After
                  </th>
                </tr>
              </thead>
              <tbody>
                {impact.map((m) => (
                  <tr key={m.label} className="border-t border-rule align-baseline">
                    <td className="py-2.5">
                      {capitalise(m.label)}
                      <span className="block text-sm leading-snug text-faint">
                        {m.detail}
                      </span>
                    </td>
                    <td className="py-2.5 pl-4 text-right whitespace-nowrap text-muted tabular-nums">
                      {m.before}
                    </td>
                    <td className="py-2.5 pl-4 text-right font-medium whitespace-nowrap tabular-nums">
                      {m.after}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Row>

          {(currentRole.highlights ?? []).map((group) => (
            <Row
              key={group.heading}
              aside={<span className="text-fg">{group.heading}</span>}
            >
              <p className="font-medium">{group.gist}.</p>
              <DashList
                items={group.points}
                className="mt-3 text-[0.9375rem] leading-relaxed text-muted"
              />
            </Row>
          ))}
        </div>
      </Section>

      {/* ── Open source ───────────────────────────────────────────────────── */}
      {oss ? (
        <Section
          title="Open source"
          action={<MoreLink href="/open-source">Every pull request</MoreLink>}
        >
          <Row aside={formatRange(oss.start, oss.end)}>
            <h3 className="font-medium">{oss.title}</h3>
            <Meta items={[oss.org]} />
            {oss.summary ? (
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
                {oss.summary}
              </p>
            ) : null}
            <DashList
              items={oss.points}
              className="mt-3 text-[0.9375rem] leading-relaxed text-muted"
            />
            <Meta className="mt-3" items={oss.tags ?? []} />
          </Row>
        </Section>
      ) : null}

      {/* ── Hackathon ─────────────────────────────────────────────────────── */}
      {hackathon ? (
        <Section
          title="Smart India Hackathon"
          action={<MoreLink href="/projects/postmark">Case study</MoreLink>}
        >
          <Row aside={formatRange(hackathon.start, hackathon.end)}>
            <h3 className="font-medium">{hackathon.title}</h3>
            <Meta items={[hackathon.org]} />
            <DashList
              items={hackathon.points}
              className="mt-3 text-[0.9375rem] leading-relaxed text-muted"
            />
            <Meta className="mt-3" items={hackathon.tags ?? []} />
          </Row>
        </Section>
      ) : null}

      {/* ── Before software ───────────────────────────────────────────────────
          Honestly dated and deliberately brief: a past job, not the argument
          of the page. */}
      <Section title="Before software">
        <div className="space-y-4">
          {earlierHistory.map((entry) => (
            <Row key={entry.id} aside={formatRange(entry.start, entry.end)}>
              <h3 className="font-medium">{entry.title}</h3>
              <Meta items={[entry.org, entry.location]} />
              {entry.points.map((point) => (
                <p
                  key={point}
                  className="mt-2 text-[0.9375rem] leading-relaxed text-muted"
                >
                  {point}
                </p>
              ))}
            </Row>
          ))}
        </div>
        <p className="mt-6 text-[0.9375rem] leading-relaxed text-muted">
          Education and certifications are on the{" "}
          <Link href="/about#education" className="link text-fg">
            about page
          </Link>
          .
        </p>
      </Section>
    </div>
  );
}

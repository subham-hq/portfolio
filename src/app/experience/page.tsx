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
  Topic,
} from "@/components/primitives";
import { currentRole, earlierHistory, impact, workHistory } from "@/content/records";
import { person } from "@/content/site";
import { formatRange } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Experience",
  description:
    `${person.position} at ${person.company}: finance integrations, a ` +
    "meter-compatibility chatbot and a product configurator, with results measured " +
    "before and after.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  const oss = workHistory.find((e) => e.id === "oss");
  const hackathon = workHistory.find((e) => e.id === "sih");

  return (
    <div className="page">
      <PageHeader
        title="Experience"
        lede={
          `${person.position} at ${person.company} since October 2026, working across three ` +
          "live codebases. Alongside it, open source and a hackathon team I led."
        }
      />

      {/* ── Current role ──────────────────────────────────────────────────── */}
      <Section title="Current role">
        <div className="space-y-10">
          <Row aside={formatRange(currentRole.start, currentRole.end)}>
            <h3 className="font-medium">
              {currentRole.title},{" "}
              <ExternalLink href={person.companyUrl} className="link">
                {person.company}
              </ExternalLink>
            </h3>
            <Meta items={[person.companyLegal, currentRole.location]} />
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
              {currentRole.summary}
            </p>
            <Meta className="mt-2" items={currentRole.stack ?? []} />
          </Row>

          <Topic title="Results">
            <table className="w-full text-[0.9375rem]">
              <caption className="caption-bottom border-t border-rule pt-2.5 text-left text-sm text-faint">
                Measured on fixed test sets, before and after each change.
              </caption>
              <thead>
                <tr className="text-left align-baseline text-sm text-faint">
                  <th scope="col" className="pb-2 font-normal">
                    Measure
                  </th>
                  <th scope="col" className="pb-2 pl-6 text-right font-normal">
                    Before
                  </th>
                  <th scope="col" className="pb-2 pl-6 text-right font-normal">
                    After
                  </th>
                </tr>
              </thead>
              <tbody>
                {impact.map((m) => (
                  <tr key={m.label} className="border-t border-rule align-baseline">
                    <td className="py-2.5">
                      {m.label}
                      <span className="block text-sm leading-snug text-faint">
                        {m.detail}
                      </span>
                    </td>
                    <td className="py-2.5 pl-6 text-right whitespace-nowrap text-muted tabular-nums">
                      {m.before}
                    </td>
                    <td className="py-2.5 pl-6 text-right font-medium whitespace-nowrap tabular-nums">
                      {m.after}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Topic>

          {(currentRole.highlights ?? []).map((group) => (
            <Topic key={group.heading} title={group.heading}>
              <DashList
                items={group.points}
                className="text-[0.9375rem] leading-relaxed text-muted"
              />
            </Topic>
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
          </Row>
        </Section>
      ) : null}

      {/* ── Hackathon ─────────────────────────────────────────────────────── */}
      {hackathon ? (
        <Section
          title="Hackathon"
          action={<MoreLink href="/projects/postmark">Case study</MoreLink>}
        >
          <Row aside={formatRange(hackathon.start, hackathon.end)}>
            <h3 className="font-medium">{hackathon.title}</h3>
            <Meta items={[hackathon.org]} />
            <DashList
              items={hackathon.points}
              className="mt-3 text-[0.9375rem] leading-relaxed text-muted"
            />
            <Meta className="mt-3" items={hackathon.stack ?? []} />
          </Row>
        </Section>
      ) : null}

      {/* ── Before software ───────────────────────────────────────────────── */}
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

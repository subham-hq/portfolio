import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmail } from "@/components/CopyEmail";
import { ExternalLink, Facts, PageHeader, Section } from "@/components/primitives";
import { links, person } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Reach ${person.name} at ${person.email}, or on LinkedIn, GitHub and X.`,
  alternates: { canonical: "/contact" },
};

/** The handle each profile URL ends in, shown instead of the full URL. */
const handle = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function ContactPage() {
  return (
    <div className="page">
      <PageHeader
        title="Contact"
        lede={
          "Email is the best way to reach me, and I usually reply within a day. If a " +
          "conversation would be quicker, book a 15-minute call."
        }
      />

      <Facts
        ruled
        className="mt-10"
        items={[
          {
            key: "Email",
            value: (
              <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <a href={links.email} className="link">
                  {person.email}
                </a>
                <CopyEmail />
              </span>
            ),
          },
          {
            key: "Call",
            value: (
              <ExternalLink href={links.cal} className="link">
                {handle(links.cal)}
              </ExternalLink>
            ),
          },
          {
            key: "LinkedIn",
            value: (
              <ExternalLink href={links.linkedin} className="link">
                {handle(links.linkedin)}
              </ExternalLink>
            ),
          },
          {
            key: "GitHub",
            value: (
              <ExternalLink href={links.github} className="link">
                {handle(links.github)}
              </ExternalLink>
            ),
          },
          {
            key: "X",
            value: (
              <ExternalLink href={links.x} className="link">
                {handle(links.x)}
              </ExternalLink>
            ),
          },
          {
            key: "YouTube",
            value: (
              <ExternalLink href={links.youtube} className="link">
                {handle(links.youtube)}
              </ExternalLink>
            ),
          },
          { key: "Location", value: `${person.location}, ${person.country}` },
          {
            key: "Time zone",
            value: `${person.utcOffset}. My team is in Stuttgart, so European working hours are routine.`,
          },
        ]}
      />

      <Section title="Send a message">
        <p className="mb-6 max-w-[38rem] text-[0.9375rem] leading-relaxed text-muted">
          The form goes straight to my inbox, and my reply goes to the address you give.
        </p>
        <ContactForm />
      </Section>
    </div>
  );
}

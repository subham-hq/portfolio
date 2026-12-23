import type { Metadata } from "next";
import { Facts, PageHeader } from "@/components/primitives";
import { emails, links, person } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms",
  description: `Terms of use for ${person.name}’s personal site.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="page">
      <PageHeader
        title="Terms"
        lede="A personal site, not a service, so there is little to govern."
      />

      <Facts
        ruled
        className="mt-10"
        items={[
          {
            key: "Purpose",
            value:
              "This is a personal portfolio. It describes my work and background. Nothing " +
              "here is an offer, a warranty or professional advice.",
          },
          {
            key: "Accuracy",
            value:
              "I keep the content current and correct. If you find something wrong or out " +
              "of date, tell me and I will fix it.",
          },
          {
            key: "Source code",
            value: (
              <>
                The code behind this site is MIT licensed and{" "}
                <a
                  href={links.source}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="link"
                >
                  on GitHub
                </a>
                . Take it, learn from it, build on it. The licence covers the code, not
                the writing or the images.
              </>
            ),
          },
          {
            key: "Content",
            value:
              "The writing, résumé, photographs and personal likeness are not licensed for " +
              "reuse. Please do not republish them as your own.",
          },
          {
            key: "Calls and messages",
            value:
              "Scheduling runs on Cal.com and is subject to their terms. Booking a call or " +
              "sending a message starts a conversation and commits neither of us to anything.",
          },
          {
            key: "External links",
            value:
              "Links to GitHub, certificate issuers and other sites are there for " +
              "verification. I do not control what those sites publish.",
          },
          {
            key: "Availability",
            value:
              "The site may be offline for maintenance or deployment. There is no uptime " +
              "commitment.",
          },
          {
            key: "Questions",
            value: (
              <a href={`mailto:${emails.legal}`} className="link">
                {emails.legal}
              </a>
            ),
          },
        ]}
      />
    </div>
  );
}

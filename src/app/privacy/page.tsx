import type { Metadata } from "next";
import { Facts, PageHeader, Section } from "@/components/primitives";
import { emails, links, person } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `How ${person.name}’s site handles visitor data. Short version: barely at all.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="page">
      <PageHeader
        title="Privacy"
        lede="No cookies, no analytics, no advertising and no cross-site tracking. Nothing is sold."
      />

      <Facts
        ruled
        className="mt-10"
        items={[
          { key: "Cookies", value: "None. The site sets no cookies of any kind." },
          {
            key: "Analytics",
            value:
              "None: no page views, sessions, performance beacons or fingerprinting. I do " +
              "not know you were here unless you write to me.",
          },
          {
            key: "Theme",
            value:
              "The site follows your system’s light or dark setting. If you override it " +
              "with the toggle, the choice is kept in your browser’s local storage and " +
              "never leaves your device.",
          },
          {
            key: "Contact form",
            value:
              "Your name, email address and message pass through a Cloudflare Worker to " +
              "Resend, an email delivery provider, which delivers them to my inbox. They " +
              "are used to reply to you and for nothing else.",
          },
          {
            key: "Booking a call",
            value:
              "Scheduling happens on Cal.com, not on this site. If you book, you give " +
              "them your name, email address and time zone so they can send the invite.",
          },
          {
            key: "Videos",
            value:
              "Project videos come from YouTube’s privacy-enhanced domain and load only " +
              "when you press play. Until then your browser makes no request to YouTube.",
          },
          {
            key: "Hosting",
            value:
              "Cloudflare Pages serves the site and logs each request (IP address, time, " +
              "user agent), as any web server must in order to answer. I see aggregate " +
              "totals, never individual visitors.",
          },
          {
            key: "Third parties",
            value:
              "Cloudflare, because it serves the page; otherwise only the ones you choose: " +
              "Resend if you send a message, Cal.com if you book a call, YouTube if you " +
              "play a video. GitHub data is fetched when the site is built, so your " +
              "browser never contacts GitHub. Fonts and images are served from this domain.",
          },
          {
            key: "Retention",
            value:
              "Messages stay in my inbox while the conversation is live and are deleted " +
              "after. Bookings live in my calendar. Ask me to remove either and I will, " +
              "the same day.",
          },
          { key: "Selling data", value: "Never. There is nothing to sell." },
        ]}
      />

      <Section title="Your data">
        <div className="prose max-w-[38rem] text-[0.9375rem] text-muted">
          <p>
            If you have written to me and want the message deleted, email{" "}
            <a href={`mailto:${emails.privacy}`} className="link text-fg">
              {emails.privacy}
            </a>{" "}
            and I will delete it. No form and no verification.
          </p>
          <p>
            Any change to this policy will appear on this page. The site’s{" "}
            <a
              href={links.source}
              target="_blank"
              rel="noreferrer noopener"
              className="link text-fg"
            >
              source code
            </a>{" "}
            is public, so the history of every change is too.
          </p>
        </div>
      </Section>
    </div>
  );
}

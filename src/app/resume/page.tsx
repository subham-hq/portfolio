import { statSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button, Meta, PageHeader } from "@/components/primitives";
import { person, resume } from "@/content/site";
import { formatMonth } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Résumé of ${person.name}, backend engineer. One page, PDF, updated ${formatMonth(resume.updated)}.`,
  alternates: { canonical: "/resume" },
};

/** Read at build time, so the label cannot drift from the file it describes. */
function pdfSize(): string | null {
  try {
    const bytes = statSync(join(process.cwd(), "public", resume.href)).size;
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  } catch {
    return null;
  }
}

/**
 * The PDF as sent with an application, previewed as an image of page one: a
 * PDF cannot be framed under this site's CSP, and phones render framed PDFs
 * poorly anyway. Everything on it is also on the site, in more detail.
 */
export default function ResumePage() {
  const size = pdfSize();

  return (
    <div className="page">
      <PageHeader
        title="Résumé"
        lede={
          "One page: the current role, merged open-source work, projects, skills and " +
          `education. Updated ${formatMonth(resume.updated)}.`
        }
      />

      <div className="no-print mt-6 flex flex-wrap gap-2">
        <Button href={resume.href} download={resume.filename} variant="primary">
          Download PDF
        </Button>
        <Button href={resume.href} external>
          Open in browser
        </Button>
      </div>
      <Meta
        className="mt-3"
        items={[
          `PDF, ${resume.format}`,
          `${resume.pages} page${resume.pages === 1 ? "" : "s"}`,
          size,
          <span key="file" className="font-mono text-[0.8125rem]">
            {resume.filename}
          </span>,
        ]}
      />

      <a
        href={resume.href}
        target="_blank"
        rel="noopener"
        aria-label="Open the résumé PDF in a new tab"
        className="mt-10 block overflow-hidden rounded-md border border-rule shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_32px_-16px_rgb(0_0_0/0.18)]"
      >
        <Image
          src={resume.preview}
          alt="Page one of the résumé: experience at energieleser, open-source contributions, projects, skills and education."
          width={resume.previewWidth}
          height={resume.previewHeight}
          sizes="(min-width: 768px) 44rem, 100vw"
          priority
          className="h-auto w-full"
        />
      </a>

      <p className="mt-4 text-sm leading-relaxed text-faint">
        The same material in more detail:{" "}
        <Link href="/experience" className="link text-muted">
          experience
        </Link>
        ,{" "}
        <Link href="/open-source" className="link text-muted">
          open source
        </Link>
        ,{" "}
        <Link href="/projects" className="link text-muted">
          projects
        </Link>{" "}
        and{" "}
        <Link href="/about#skills" className="link text-muted">
          skills
        </Link>
        .
      </p>
    </div>
  );
}

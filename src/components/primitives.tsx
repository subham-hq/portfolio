import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { cx } from "@/lib/utils";

/**
 * The few shapes every page is built from. Each page composes these and adds
 * nothing of its own, which is what keeps the site consistent.
 */

/* ──────────────────────────────────────────────────────── inline markup ── */

/**
 * Renders the two bits of markup a content string may use: `code` for
 * identifiers, and **bold** for the phrase a point leads with.
 */
export function Inline({ text }: { text: string }): ReactNode {
  return text.split(/(`[^`]+`|\*\*.+?\*\*)/).map((part, i) => {
    if (part.startsWith("`")) return <code key={i}>{part.slice(1, -1)}</code>;
    if (part.startsWith("**")) {
      return (
        <strong key={i}>
          <Inline text={part.slice(2, -2)} />
        </strong>
      );
    }
    return part;
  });
}

/** Strings go through the markup above; anything else is already rendered. */
const render = (node: ReactNode): ReactNode =>
  typeof node === "string" ? <Inline text={node} /> : node;

/* ─────────────────────────────────────────────────────────────── arrows ── */

const ARROWS = {
  right: "M3.5 8h9M8.5 4l4 4-4 4",
  left: "M12.5 8h-9M7.5 4l-4 4 4 4",
  "up-right": "M5 11l6-6M6 5h5v5",
  down: "M8 3.5v9M4 8.5l4 4 4-4",
} as const;

/**
 * Drawn rather than typed: the Latin subset of Inter that Google Fonts serves
 * has no arrow glyphs, so a typed → would fall back to whatever the visitor's
 * system font draws.
 */
export function Arrow({
  direction = "right",
  className,
}: {
  direction?: keyof typeof ARROWS;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cx("inline-block size-[0.85em] shrink-0 align-[-0.1em]", className)}
    >
      <path d={ARROWS[direction]} />
    </svg>
  );
}

/* ──────────────────────────────────────────────────────────────── links ── */

/**
 * Opens in a new tab and says so with ↗. Every page uses this for anything
 * off-site, so external links look the same everywhere.
 *
 * The last word and the arrow are kept on one line, so the arrow can never
 * wrap onto a line by itself. Inline code counts as one word.
 */
export function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: string;
  className?: string;
}) {
  const lastWord = children.match(/(?:`[^`]*`|[^\s`])+/g)?.at(-1) ?? "";
  const rest = children.slice(0, children.length - lastWord.length);

  return (
    <a href={href} target="_blank" rel="noreferrer noopener" className={className}>
      <Inline text={rest} />
      <span className="whitespace-nowrap">
        <Inline text={lastWord} />
        <Arrow direction="up-right" className="ml-0.5 text-faint" />
      </span>
    </a>
  );
}

/** "Full history →" — the link beside a section title, or under a list. */
export function MoreLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-fg"
    >
      {children}
      <Arrow />
    </Link>
  );
}

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  /** Saves the target under this filename instead of navigating to it. */
  download?: string;
  external?: boolean;
};

export function Button({
  href,
  children,
  variant = "secondary",
  download,
  external,
}: ButtonProps) {
  // 40px tall on touch screens, 36px from 640px up.
  const className = cx(
    "inline-flex h-10 items-center justify-center gap-2 rounded-md px-4 text-sm font-medium transition-colors sm:h-9 sm:px-3.5",
    variant === "primary"
      ? "bg-fg text-bg hover:bg-fg/85"
      : "border border-rule-strong text-fg hover:bg-subtle",
  );

  if (download) {
    return (
      <a href={href} download={download} className={className}>
        {children}
        <Arrow direction="down" />
      </a>
    );
  }
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer noopener" className={className}>
        {children}
        <Arrow direction="up-right" />
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

/* ────────────────────────────────────────────────────────────── layout ── */

export function PageHeader({ title, lede }: { title: ReactNode; lede?: ReactNode }) {
  return (
    <header className="pt-10 sm:pt-16">
      <h1 className="text-[1.75rem] leading-[1.15] font-semibold tracking-[-0.022em] sm:text-[2rem]">
        {title}
      </h1>
      {lede ? (
        <p className="mt-3 max-w-[38rem] text-[1.0625rem] leading-relaxed text-muted">
          {lede}
        </p>
      ) : null}
    </header>
  );
}

/** A titled block. The hairline under the title is the site's one structural
 *  device: it reads as a section of a document. */
export function Section({
  id,
  title,
  action,
  children,
  className,
}: {
  id?: string;
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cx("mt-14 sm:mt-20", className)}>
      <div className="mb-6 flex items-baseline justify-between gap-4 border-b border-rule pb-2.5">
        <h2 className="text-[1.0625rem] font-semibold tracking-[-0.011em]">{title}</h2>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
      {children}
    </section>
  );
}

/** The two columns every row on the site shares. One column below 640px, and
 *  baseline-aligned, so the aside sits level with the content's first line. */
const COLUMNS = "grid gap-x-6 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:items-baseline";

/** A narrow aside (a date, a key) and the content beside it. */
export function Row({
  aside,
  children,
  className,
}: {
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx(COLUMNS, "gap-y-0.5", className)}>
      <div className="text-sm text-faint tabular-nums">{aside}</div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** A row led by a heading: an area of a job, a part of a case study. */
export function Topic({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className={cx(COLUMNS, "gap-y-2")}>
      <h3 className="text-[0.9375rem] leading-snug font-medium">{title}</h3>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/**
 * Key–value pairs: specifications, facts, policies. Under a section title the
 * title's own hairline is the top edge. `ruled` closes the table with one
 * above and below, for a page that opens with it.
 */
export function Facts({
  items,
  ruled,
  className,
}: {
  items: readonly { key: string; value: ReactNode }[];
  ruled?: boolean;
  className?: string;
}) {
  return (
    <dl className={cx(ruled && "border-y border-rule", className)}>
      {items.map((item, i) => (
        <div
          key={item.key}
          className={cx(
            COLUMNS,
            "gap-y-0.5 py-3",
            !ruled && "first:pt-0 last:pb-0",
            i > 0 && "border-t border-rule",
          )}
        >
          <dt className="text-sm text-faint">{item.key}</dt>
          <dd className="text-[0.9375rem] leading-relaxed">{render(item.value)}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ──────────────────────────────────────────────────────────────── text ── */

/**
 * "Python · Flask · PostgreSQL". Each separator is glued to the item before
 * it with a no-break space, so a wrapped line never starts with a dot.
 */
export function Meta({ items, className }: { items: ReactNode[]; className?: string }) {
  const present = items.filter(
    (item) => item !== null && item !== undefined && item !== false && item !== "",
  );
  return (
    <p className={cx("text-sm leading-6 text-faint", className)}>
      {present.map((item, i) => (
        <Fragment key={i}>
          {render(item)}
          {i < present.length - 1 ? " · " : null}
        </Fragment>
      ))}
    </p>
  );
}

export function DashList({
  items,
  className,
}: {
  items: readonly string[];
  className?: string;
}) {
  return (
    <ul className={cx("dash-list", className)}>
      {items.map((item) => (
        <li key={item}>
          <Inline text={item} />
        </li>
      ))}
    </ul>
  );
}

export function Prose({
  paragraphs,
  className,
}: {
  paragraphs: readonly string[];
  className?: string;
}) {
  return (
    <div className={cx("prose", className)}>
      {paragraphs.map((p) => (
        <p key={p}>
          <Inline text={p} />
        </p>
      ))}
    </div>
  );
}

"use client";

import { useId, useState } from "react";
import type { FormEvent } from "react";
import { z } from "zod";
import { person } from "@/content/site";
import { cx } from "@/lib/utils";

/**
 * Contact form.
 *
 * The site is a static export, so there is no server here to receive a POST.
 * The form posts to a Cloudflare Worker, which holds the Resend API key and
 * relays the message. The key never reaches the bundle.
 *
 * Validation runs here as a courtesy to the visitor, not as a control: anyone
 * can POST to the Worker directly, so the Worker validates again and is the
 * real boundary.
 *
 * Every outcome is visible. A failed send says so and gives the address to
 * write to instead; a message is never swallowed silently.
 */

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80),
  email: z.string().trim().email("Enter an email address I can reply to."),
  subject: z.string().trim().min(3, "Add a subject.").max(120),
  body: z
    .string()
    .trim()
    .min(20, "Tell me a little more: 20 characters at least.")
    .max(4000, "That is over 4,000 characters. Email me directly instead."),
});

const ENDPOINT = "https://contact-form.subham-bh.workers.dev";

type Field = "name" | "email" | "subject" | "body";
type Status = "idle" | "sending" | "sent" | "error";

const FIELD_ORDER: Field[] = ["name", "email", "subject", "body"];
const EMPTY: Record<Field, string> = { name: "", email: "", subject: "", body: "" };

function FieldRow({
  label,
  name,
  value,
  onChange,
  error,
  type = "text",
  rows,
  autoComplete,
}: {
  label: string;
  name: Field;
  value: string;
  onChange: (name: Field, value: string) => void;
  error?: string;
  type?: string;
  rows?: number;
  autoComplete?: string;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  // 16px text: iOS Safari zooms the page on focus for anything smaller.
  const control = cx(
    "block w-full rounded-md border bg-bg px-3 text-base text-fg transition-colors",
    "focus:border-fg focus:ring-1 focus:ring-fg focus:outline-none",
    error ? "border-danger" : "border-rule-strong",
  );

  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {rows ? (
        <textarea
          id={id}
          name={name}
          rows={rows}
          required
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cx(control, "resize-y py-2.5 leading-relaxed")}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          required
          value={value}
          onChange={(e) => onChange(name, e.target.value)}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={cx(control, "h-11")}
        />
      )}
      {error ? (
        <p id={errorId} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  // Only a transport failure warrants sending the visitor to email instead.
  // A validation failure is theirs to fix in place.
  const [showFallback, setShowFallback] = useState(false);

  const update = (name: Field, value: string) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
    // Typing again clears the outcome of the previous attempt.
    setStatus((s) => (s === "idle" || s === "sending" ? s : "idle"));
  };

  const fail = (text: string, fallback: boolean) => {
    setStatus("error");
    setMessage(text);
    setShowFallback(fallback);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;

    // Honeypot: hidden from sight and from assistive technology. Anything in it
    // came from a bot, so report success and let it stop retrying. The Worker
    // repeats this check, since a bot posting directly never runs this code.
    const honeypot = (form.elements.namedItem("company") as HTMLInputElement | null)
      ?.value;
    if (honeypot) {
      setStatus("sent");
      return;
    }

    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as Field | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      fail("Check the fields marked above.", false);
      // Move focus to the first field to fix, once its error is rendered and
      // linked, so a screen reader announces the message with the field.
      const first = FIELD_ORDER.find((f) => next[f]);
      if (first) {
        requestAnimationFrame(() => {
          (form.elements.namedItem(first) as HTMLElement | null)?.focus();
        });
      }
      return;
    }

    setStatus("sending");

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: parsed.data.name,
          email: parsed.data.email,
          subject: parsed.data.subject,
          message: parsed.data.body,
        }),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok || !result?.success) {
        throw new Error(
          typeof result?.error === "string" ? result.error : `HTTP ${response.status}`,
        );
      }

      setValues(EMPTY);
      setErrors({});
      setMessage("");
      setShowFallback(false);
      setStatus("sent");
    } catch (err) {
      // Keep the real reason in the console; the visitor gets the address.
      console.error("Contact form submission failed:", err);
      fail("The message did not send. Please email me directly at", true);
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="max-w-[36rem] space-y-5">
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <FieldRow
          label="Name"
          name="name"
          value={values.name}
          onChange={update}
          error={errors.name}
          autoComplete="name"
        />
        <FieldRow
          label="Email"
          name="email"
          type="email"
          value={values.email}
          onChange={update}
          error={errors.email}
          autoComplete="email"
        />
      </div>
      <FieldRow
        label="Subject"
        name="subject"
        value={values.subject}
        onChange={update}
        error={errors.subject}
      />
      <FieldRow
        label="Message"
        name="body"
        rows={7}
        value={values.body}
        onChange={update}
        error={errors.body}
      />

      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 pt-1">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-10 items-center justify-center rounded-md bg-fg px-4 text-sm font-medium text-bg transition-colors hover:bg-fg/85 disabled:cursor-wait disabled:opacity-60 sm:h-9 sm:px-3.5"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        {/* Always rendered, so screen readers announce what appears in it. */}
        <p
          aria-live="polite"
          className={cx("text-sm", status === "error" ? "text-danger" : "text-muted")}
        >
          {status === "sent" ? "Sent. I will reply to the address you gave." : null}
          {status === "error" ? (
            <>
              {message}
              {showFallback ? (
                <>
                  {" "}
                  <a href={`mailto:${person.email}`} className="link">
                    {person.email}
                  </a>
                  .
                </>
              ) : null}
            </>
          ) : null}
        </p>
      </div>
    </form>
  );
}

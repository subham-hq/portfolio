"use client";

import { useEffect, useState } from "react";
import { person } from "@/content/site";

/**
 * For the visitor a mailto: link fails: webmail, or a phone with no mail
 * client set up. One tap puts the address on their clipboard.
 */
export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
    } catch {
      // Clipboard blocked (insecure context or denied permission). The address
      // is on screen next to this button, so there is still a path.
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-md border border-rule-strong px-2 py-0.5 text-sm text-muted transition-colors hover:bg-subtle hover:text-fg"
    >
      {copied ? "Copied" : "Copy"}
      <span aria-live="polite" className="sr-only">
        {copied ? `${person.email} copied to clipboard` : ""}
      </span>
    </button>
  );
}

"use client";

import { useEffect } from "react";
import { Button, PageHeader } from "@/components/primitives";
import { links, person } from "@/content/site";

/**
 * Route-level error boundary. It states what happened and gives a way
 * forward. The digest is shown because it is the one thing that makes a
 * report actionable.
 */
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Keep the failure visible in the browser console.
    console.error(error);
  }, [error]);

  return (
    <div className="page">
      <PageHeader
        title="This page failed to load"
        lede={
          <>
            The rest of the site is unaffected. Try again; if it keeps failing, email{" "}
            <a href={links.email} className="link text-fg">
              {person.email}
            </a>
            {error.digest ? " and quote the reference below." : "."}
          </>
        }
      />
      {error.digest ? (
        <p className="mt-4 text-sm text-faint">
          Reference <span className="font-mono text-muted">{error.digest}</span>
        </p>
      ) : null}
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={reset}
          className="inline-flex h-10 items-center justify-center rounded-md bg-fg px-4 text-sm font-medium text-bg transition-colors hover:bg-fg/85 sm:h-9 sm:px-3.5"
        >
          Try again
        </button>
        <Button href="/">Go to the home page</Button>
      </div>
    </div>
  );
}

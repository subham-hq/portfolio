"use client";

// A plain constants module, safe to import even though this file replaces the
// root layout: it has no dependency on the layout that just failed.
import { person } from "@/content/site";

/**
 * Replaces the root layout when the layout itself throws, so it cannot rely on
 * the stylesheet, the fonts or any provider. Styles are inline for that reason,
 * with the site's colours written out; this is the one file where that is
 * correct.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background: "#ffffff",
          color: "#171717",
          fontFamily: "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif",
          lineHeight: 1.6,
          WebkitFontSmoothing: "antialiased",
        }}
      >
        <main style={{ maxWidth: "44rem", margin: "0 auto", padding: "4rem 1.5rem" }}>
          <h1
            style={{
              fontSize: "1.75rem",
              lineHeight: 1.15,
              fontWeight: 600,
              letterSpacing: "-0.022em",
              margin: 0,
            }}
          >
            The site failed to load
          </h1>
          <p style={{ maxWidth: "38rem", color: "#525252", margin: "0.75rem 0 0" }}>
            {`Reloading usually fixes it. If it does not, email ${person.email}`}
            {error.digest ? ` and quote reference ${error.digest}.` : "."}
          </p>
          <button
            type="button"
            onClick={reset}
            style={{
              marginTop: "1.5rem",
              height: "2.25rem",
              padding: "0 0.875rem",
              border: 0,
              borderRadius: "6px",
              background: "#171717",
              color: "#ffffff",
              font: "inherit",
              fontSize: "0.875rem",
              fontWeight: 500,
              cursor: "pointer",
            }}
          >
            Reload
          </button>
        </main>
      </body>
    </html>
  );
}

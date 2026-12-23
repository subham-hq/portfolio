"use client";

import { useEffect } from "react";
import { currentTheme, syncThemeColor, toggleTheme } from "@/lib/theme";

/**
 * Both icons are always in the markup; globals.css shows the right one for the
 * theme in use. Nothing here depends on state, so the server-rendered button
 * is correct before any JavaScript runs and there is nothing to hydrate.
 */
export function ThemeToggle() {
  // A stored choice was applied before paint, but the browser-chrome colour
  // tags come from the server and follow the system. Bring them into line.
  useEffect(() => {
    if (document.documentElement.hasAttribute("data-theme")) {
      syncThemeColor(currentTheme());
    }
  }, []);

  return (
    <button
      type="button"
      onClick={() => toggleTheme()}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className="inline-flex size-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-subtle hover:text-fg"
    >
      {/* Moon: shown in light mode, offers dark. */}
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className="light-only size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M13.5 9.6A5.75 5.75 0 0 1 6.4 2.5a5.75 5.75 0 1 0 7.1 7.1Z" />
      </svg>
      {/* Sun: shown in dark mode, offers light. */}
      <svg
        viewBox="0 0 16 16"
        aria-hidden="true"
        className="dark-only size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.4}
        strokeLinecap="round"
      >
        <circle cx="8" cy="8" r="2.75" />
        <path d="M8 1.5v1.25M8 13.25v1.25M1.5 8h1.25M13.25 8h1.25M3.4 3.4l.9.9M11.7 11.7l.9.9M3.4 12.6l.9-.9M11.7 4.3l.9-.9" />
      </svg>
    </button>
  );
}

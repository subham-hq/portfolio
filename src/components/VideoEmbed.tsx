"use client";

import { useState } from "react";

/**
 * CLICK-TO-LOAD VIDEO
 *
 * A plain YouTube iframe pulls about a megabyte of third-party script on every
 * page view and contacts Google before the reader has asked for anything. This
 * shows one row with a play button and creates the iframe on the first click,
 * so only the people who want the video pay for it.
 *
 *   · youtube-nocookie.com: same player, no tracking cookie until playback
 *     starts. The privacy page says the site sets no third-party cookies, and
 *     this keeps that true.
 *   · No thumbnail from i.ytimg.com: that would widen img-src in the CSP to a
 *     host outside this site's control.
 *
 * CSP: playback needs `frame-src https://www.youtube-nocookie.com` in
 * public/_headers.
 */

/** The button that had focus is gone once the player is in, so focus moves to
 *  the player instead of falling back to the top of the page. */
const takeFocus = (frame: HTMLIFrameElement | null) =>
  frame?.focus({ preventScroll: true });

export function VideoEmbed({
  id,
  title,
}: {
  /** YouTube video id: the part after `v=` or `youtu.be/`. */
  id: string;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        ref={takeFocus}
        src={
          `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` +
          "?autoplay=1&rel=0&modestbranding=1&playsinline=1"
        }
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="aspect-video w-full rounded-lg border border-rule bg-subtle"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="flex w-full cursor-pointer items-center gap-4 rounded-lg border border-rule-strong px-4 py-3.5 text-left transition-colors hover:bg-subtle"
    >
      <span
        aria-hidden="true"
        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-fg text-bg"
      >
        {/* Nudged right: a triangle's visual centre sits left of its box. */}
        <svg viewBox="0 0 24 24" className="ml-0.5 size-4 fill-current">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
      <span>
        <span className="sr-only">Play video: </span>
        <span className="block text-[0.9375rem] leading-snug font-medium">{title}</span>
        <span className="mt-0.5 block text-sm text-faint">
          Loads from YouTube when you press play.
        </span>
      </span>
    </button>
  );
}

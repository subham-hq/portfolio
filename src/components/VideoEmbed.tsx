"use client";

import { useState } from "react";
import { cx } from "@/lib/utils";

/**
 * CLICK-TO-LOAD VIDEO
 *
 * A plain YouTube iframe pulls about a megabyte of third-party script on every
 * page view and contacts Google before the reader has asked for anything. This
 * renders a facade — a frame, a play button, the title — and creates the
 * iframe on the first click. The cost of the video is paid by the people who
 * want the video.
 *
 *   · youtube-nocookie.com: same player, no tracking cookie until playback
 *     starts. The privacy page says the site sets no third-party cookies, and
 *     this keeps that true.
 *   · The control is a real <button> with an accessible name.
 *   · No thumbnail from i.ytimg.com: that would widen img-src in the CSP to a
 *     host outside this site's control.
 *
 * CSP: playback needs `frame-src https://www.youtube-nocookie.com` in
 * public/_headers.
 */

export interface VideoEmbedProps {
  /** YouTube video id — the part after `v=` or `youtu.be/`. */
  id: string;
  /** Used as the iframe title and the button's accessible name. */
  title: string;
  caption?: string;
  className?: string;
}

export function VideoEmbed({ id, title, caption, className }: VideoEmbedProps) {
  const [playing, setPlaying] = useState(false);

  const src =
    `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` +
    "?autoplay=1&rel=0&modestbranding=1&playsinline=1";

  return (
    <figure className={cx("m-0", className)}>
      <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-rule bg-subtle">
        {playing ? (
          <iframe
            src={src}
            title={title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${title}`}
            className="group absolute inset-0 flex size-full cursor-pointer flex-col items-center justify-center gap-4 px-6 text-center"
          >
            <span
              aria-hidden="true"
              className="flex size-12 items-center justify-center rounded-full bg-fg text-bg transition-opacity group-hover:opacity-85 sm:size-14"
            >
              {/* Nudged right: a triangle's visual centre sits left of its box. */}
              <svg viewBox="0 0 24 24" className="ml-0.5 size-5 fill-current">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
            <span className="max-w-[34ch] text-[0.9375rem] leading-snug text-muted">
              {title}
            </span>
          </button>
        )}
      </div>

      <figcaption className="mt-3 text-sm text-faint">
        {caption ? `${caption} · ` : ""}
        {playing ? "Playing from YouTube." : "Loads from YouTube when you press play."}
      </figcaption>
    </figure>
  );
}

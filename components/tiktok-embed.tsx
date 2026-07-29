"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    tiktokEmbed?: { lib?: { render: (nodes: Element[]) => void } };
  }
}

const EMBED_SCRIPT_ID = "tiktok-embed-lib";
const EMBED_SRC = "https://www.tiktok.com/embed.js";

/**
 * TikTok's embed.js only scans the DOM once, right after it loads — it has
 * no MutationObserver, so blockquotes mounted later by client-side
 * navigation are never picked up and stay stuck as an empty placeholder.
 * Its own scan (collectNodes) finds every <blockquote class="tiktok-embed">
 * that has no `id` yet and hands them to `window.tiktokEmbed.lib.render()`;
 * once rendered a node gets an id, so calling render() again is always safe
 * — it only ever touches the ones that are still unprocessed.
 */
function renderPendingEmbeds(attempt = 0) {
  const nodes = Array.from(document.getElementsByClassName("tiktok-embed")).filter(
    (el) => el.tagName === "BLOCKQUOTE" && !el.id
  );
  if (!nodes.length) return;

  if (window.tiktokEmbed?.lib?.render) {
    window.tiktokEmbed.lib.render(nodes);
    return;
  }

  if (!document.getElementById(EMBED_SCRIPT_ID)) {
    const script = document.createElement("script");
    script.id = EMBED_SCRIPT_ID;
    script.src = EMBED_SRC;
    script.async = true;
    document.body.appendChild(script);
  }

  // The library itself loads asynchronously (embed.js fetches it), so
  // `window.tiktokEmbed.lib` may not exist yet even once our script tag
  // has loaded — poll briefly instead of giving up after one try.
  if (attempt < 20) {
    setTimeout(() => renderPendingEmbeds(attempt + 1), 150);
  }
}

/** Renders a single TikTok video via the official oEmbed blockquote + embed.js. */
export function TikTokEmbed({ url }: { url: string }) {
  useEffect(() => {
    renderPendingEmbeds();
  }, [url]);

  // embed.js resolves the video ID from `cite` via an oEmbed call, and that
  // lookup silently fails (iframe src ends up `/embed/v2/null`) more often
  // than the official widget lets on — passing `data-video-id` (as TikTok's
  // own "Embed video" snippet does) skips that lookup entirely.
  const videoId = url.match(/\/video\/(\d+)/)?.[1];

  return (
    <blockquote
      className="tiktok-embed mx-auto"
      cite={url}
      data-video-id={videoId}
      style={{ maxWidth: 325, minWidth: 325 }}
    >
      <section />
    </blockquote>
  );
}

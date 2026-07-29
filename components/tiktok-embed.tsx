"use client";

import Script from "next/script";

/** Renders a single TikTok video via the official oEmbed blockquote + embed.js. */
export function TikTokEmbed({ url }: { url: string }) {
  return (
    <>
      <blockquote
        className="tiktok-embed mx-auto"
        cite={url}
        style={{ maxWidth: 325, minWidth: 325 }}
      >
        <section />
      </blockquote>
      <Script src="https://www.tiktok.com/embed.js" strategy="lazyOnload" />
    </>
  );
}

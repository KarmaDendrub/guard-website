import { cn } from "@/lib/utils";
import { TikTokEmbed } from "@/components/tiktok-embed";

/** Grid of TikTok embeds — one column on mobile, side by side on desktop when there's more than one. */
export function TikTokVideos({ urls }: { urls: string[] }) {
  if (!urls.length) return null;

  return (
    <div className={cn("mt-8 grid gap-6", urls.length > 1 ? "sm:grid-cols-2" : "grid-cols-1")}>
      {urls.map((url) => (
        <TikTokEmbed key={url} url={url} />
      ))}
    </div>
  );
}

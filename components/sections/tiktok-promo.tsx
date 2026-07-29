import { TikTokEmbed } from "@/components/tiktok-embed";

const HOMEPAGE_TIKTOK_URL = "https://www.tiktok.com/@guard.dnipro/video/7459440582046403845";

export function TikTokPromoSection() {
  return (
    <section className="bg-light py-12 sm:py-16">
      <div className="container-x flex justify-center">
        <TikTokEmbed url={HOMEPAGE_TIKTOK_URL} />
      </div>
    </section>
  );
}

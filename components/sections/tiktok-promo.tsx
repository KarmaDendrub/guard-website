import { TikTokEmbed } from "@/components/tiktok-embed";

const HOMEPAGE_TIKTOK_URL = "https://vt.tiktok.com/ZS41sCtwY/";

export function TikTokPromoSection() {
  return (
    <section className="bg-light py-12 sm:py-16">
      <div className="container-x flex justify-center">
        <TikTokEmbed url={HOMEPAGE_TIKTOK_URL} />
      </div>
    </section>
  );
}

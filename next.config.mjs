import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // SVG placeholders are served via <Image unoptimized> rather than through the
  // optimizer, so no dangerouslyAllowSVG is needed.
  images: {
    // Images uploaded to Sanity are served from its CDN.
    remotePatterns: [{ protocol: "https", hostname: "cdn.sanity.io" }],
  },
  // The cPanel/CloudLinux hosting account reports the host's full CPU count
  // via os.cpus(), but its actual LVE resource slice is much smaller. Left
  // at the default, Next.js spawns a build worker per reported CPU and hits
  // the account's process/thread ceiling (pthread_create: EAGAIN).
  experimental: {
    cpus: 1,
    workerThreads: false,
  },
};

export default withNextIntl(nextConfig);

// next.config.ts — ProRide Program
// Birleşik config: cache headers + görsel yönlendirmeleri

import type { NextConfig } from "next";

const IMAGE_REDIRECTS: { source: string; destination: string }[] = [
  { source: "/gallery/dag-yolu.jpg", destination: "/gallery/roadcraft-dag-yolu-ikili-viraj.jpg" },
  { source: "/gallery/konvoy.jpg", destination: "/gallery/roadcraft-dag-yolu-konvoy.jpg" },
  { source: "/gallery/viraj-solo.jpg", destination: "/gallery/roadcraft-keskin-viraj-tek-surucu.jpg" },
  { source: "/gallery/grup-gol.jpg", destination: "/gallery/roadcraft-gol-kenari-grup.jpg" },
  { source: "/gallery/viraj-ikili.jpg", destination: "/gallery/roadcraft-orman-yolu-ikili.jpg" },
  { source: "/gallery/orman-viraj.jpg", destination: "/gallery/roadcraft-cam-ormaninda-viraj.jpg" },
  { source: "/gallery/fullcontrol-slalom.jpg", destination: "/gallery/fullcontrol-koni-slalom.jpg" },
  { source: "/gallery/fullcontrol-ducati.jpg", destination: "/gallery/fullcontrol-birebir-egitmen-yonlendirme.jpg" },
  { source: "/gallery/fullcontrol-brief.jpg", destination: "/gallery/fullcontrol-egitmen-brifingi.jpg" },
  { source: "/modules/theory.jpg", destination: "/modules/teorik-calisma-sinif-egitimi.jpg" },
  { source: "/modules/fullcontrol-v2.jpg", destination: "/modules/fullcontrol-kapali-alan-viraj.jpg" },
  { source: "/modules/roadcraft.jpg", destination: "/modules/roadcraft-orman-yolu-grup.jpg" },
  { source: "/modules/trailcraft.jpg", destination: "/modules/trailcraft-offroad-toprak-yol.jpg" },
];

const nextConfig: NextConfig = {
  async redirects() {
    return IMAGE_REDIRECTS.map((r) => ({
      source: r.source,
      destination: r.destination,
      permanent: true,
    }));
  },

  async headers() {
    return [
      {
        source: "/_next/static/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/gallery/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/:path*.(jpg|jpeg|png|svg|webp|avif|ico|woff|woff2|webmanifest)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/:path((?!api/).*)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400" },
        ],
      },
    ];
  },
};

export default nextConfig;

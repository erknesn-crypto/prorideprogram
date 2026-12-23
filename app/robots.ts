// app/robots.ts
// ProRide Program — robots.txt (Next.js App Router)

import type { MetadataRoute } from "next";

const SITE_URL = "https://prorideprogram.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}

// app/sitemap.ts
// ProRide Program — sitemap.xml, görsel kayıtları dahil (Next.js App Router)

import type { MetadataRoute } from "next";

const SITE_URL = "https://prorideprogram.com";

const LAST_CONTENT_UPDATE = new Date("2026-12-24");

const IMAGES: { path: string; title: string }[] = [
  { path: "/gallery/roadcraft-dag-yolu-ikili-viraj.jpg", title: "RoadCraft eğitiminde dağ yolunda ikili viraj" },
  { path: "/gallery/roadcraft-dag-yolu-konvoy.jpg", title: "RoadCraft eğitiminde dağ yolunda ProRide konvoyu" },
  { path: "/gallery/roadcraft-keskin-viraj-tek-surucu.jpg", title: "RoadCraft eğitiminde keskin virajda tek sürücü" },
  { path: "/gallery/roadcraft-gol-kenari-grup.jpg", title: "RoadCraft eğitiminde göl kenarında grup" },
  { path: "/gallery/roadcraft-orman-yolu-ikili.jpg", title: "RoadCraft eğitiminde orman yolunda ikili sürüş" },
  { path: "/gallery/roadcraft-cam-ormaninda-viraj.jpg", title: "RoadCraft eğitiminde çam ormanında viraj" },
  { path: "/modules/roadcraft-orman-yolu-grup.jpg", title: "RoadCraft ileri sürüş teknikleri eğitimi" },
  { path: "/gallery/fullcontrol-koni-slalom.jpg", title: "FullControl eğitiminde koni slalomu" },
  { path: "/gallery/fullcontrol-birebir-egitmen-yonlendirme.jpg", title: "FullControl birebir eğitimde eğitmen yönlendirmesi" },
  { path: "/gallery/fullcontrol-egitmen-brifingi.jpg", title: "FullControl eğitimi öncesi eğitmen brifingi" },
  { path: "/modules/fullcontrol-kapali-alan-viraj.jpg", title: "FullControl hakimiyet eğitimi kapalı alan çalışması" },
  { path: "/modules/teorik-calisma-sinif-egitimi.jpg", title: "Teorik çalışma sınıf eğitimi" },
  { path: "/modules/trailcraft-offroad-toprak-yol.jpg", title: "TrailCraft offroad toprak yol eğitimi" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 1,
      images: IMAGES.map((i) => `${SITE_URL}${i.path}`),
    },
  ];
}

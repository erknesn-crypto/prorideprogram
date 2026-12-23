import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ProRideJsonLd } from "@/lib/proride-structured-data";
import "./globals.css";

const SITE_URL = "https://prorideprogram.com";

const TITLE = "Motosiklet İleri Sürüş Eğitimi Bursa | ProRide Program";

const DESCRIPTION =
  "Bursa'da MEB belgeli eğitmenle güvenli ve ileri sürüş eğitimi. FullControl hakimiyet, Roadcraft yol eğitimi, TrailCraft offroad. Birebir veya grup.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: TITLE,
  description: DESCRIPTION,

  keywords: [
    "motosiklet ileri sürüş eğitimi",
    "motosiklet güvenli sürüş eğitimi",
    "Bursa motosiklet eğitimi",
    "FullControl eğitimi",
    "Roadcraft eğitimi",
    "TrailCraft offroad",
    "ProRide Program",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: "ProRide Program",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ProRide Program — motosiklet güvenli ve ileri sürüş eğitimi",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <body className="grain-overlay font-sans antialiased">
        <ProRideJsonLd />
        {children}
      </body>
    </html>
  );
}

// lib/proride-structured-data.tsx
// ProRide Program — JSON-LD yapılandırılmış veri (schema.org)
//
// KULLANIM (Next.js App Router)
//   app/layout.tsx içinde:
//     import { ProRideJsonLd } from "@/lib/proride-structured-data";
//     <body><ProRideJsonLd />{children}</body>

import type { ReactElement } from "react";

export const SITE_URL = "https://prorideprogram.com";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const PERSON_ID = `${SITE_URL}/#erkan-esin`;

export type JsonLdNode = Record<string, unknown>;

// Kurum profilleri — EducationalOrganization düğümüne eklenir.
export const SOCIAL_PROFILES: readonly string[] = [
  "https://www.instagram.com/prorideprogram/"
];

// Kişisel profiller — Person düğümüne eklenir.
// YouTube kanalı ProRide'a değil Erkan Esin'e ait, bu yüzden burada.
export const PERSON_PROFILES: readonly string[] = [
  "https://www.youtube.com/@erknesn"
];

const organizationNode: JsonLdNode = {
  "@type": "EducationalOrganization",
  "@id": ORGANIZATION_ID,
  "name": "ProRide Program",
  "legalName": "Asistpro Bilişim ve Altyapı Hizmetleri Ltd. Şti.",
  "url": `${SITE_URL}/`,
  "logo": `${SITE_URL}/logo-dark.jpg`,
  "image": `${SITE_URL}/og-image.png`,
  "description": "Motosiklet güvenli ve ileri sürüş teknikleri eğitim programı. Motorcycle Roadcraft metodolojisi temelinde, MEB belgeli eğitmenle Bursa'da birebir ve grup eğitimleri.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Fatih Sultan Mehmet Bulvarı No:41/A, İhsaniye Mah.",
    "postalCode": "16510",
    "addressLocality": "Nilüfer",
    "addressRegion": "Bursa",
    "addressCountry": "TR"
  },
  "areaServed": {
    "@type": "City",
    "name": "Bursa"
  },
  "founder": {
    "@type": "Person",
    "@id": PERSON_ID
  },
  ...(SOCIAL_PROFILES.length > 0 ? { "sameAs": [...SOCIAL_PROFILES] } : {})
};

const personNode: JsonLdNode = {
  "@type": "Person",
  "@id": PERSON_ID,
  "name": "Erkan Esin",
  "jobTitle": "Program Koordinatörü ve Eğitmen",
  "worksFor": {
    "@id": ORGANIZATION_ID
  },
  "hasCredential": {
    "@type": "EducationalOccupationalCredential",
    "name": "MEB Motosiklet Güvenli ve İleri Sürüş Teknikleri Belgesi",
    "credentialCategory": "certificate"
  },
  "knowsAbout": [
    "Motosiklet güvenli sürüş teknikleri",
    "Motorcycle Roadcraft",
    "FullControl hakimiyet eğitimi",
    "İleri sürüş"
  ],
  ...(PERSON_PROFILES.length > 0 ? { "sameAs": [...PERSON_PROFILES] } : {})
};

const coursesNode: JsonLdNode = {
  "@type": "ItemList",
  "name": "ProRide Program 2026 Eğitimleri",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "item": {
        "@type": "Course",
        "name": "Teorik Çalışma — Sürüş Zihinde Başlar",
        "description": "Motosiklet Yol Sanatı metodolojisi ile risk yönetimi, yol okuma ve sürüş psikolojisi üzerine temel teorik eğitim. 4 saat, maksimum 8 kişi.",
        "provider": { "@id": ORGANIZATION_ID },
        "inLanguage": "tr",
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "onsite",
          "courseWorkload": "PT4H",
          "location": { "@type": "Place", "name": "Bursa" }
        }
      }
    },
    {
      "@type": "ListItem",
      "position": 2,
      "item": {
        "@type": "Course",
        "name": "FullControl — Hakimiyet Eğitimi",
        "description": "Kapalı alanda viraj teknikleri, acil frenleme, manevra becerileri ve düşük hızda denge çalışmaları. 1 tam gün, maksimum 5 kişi.",
        "provider": { "@id": ORGANIZATION_ID },
        "inLanguage": "tr",
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "onsite",
          "courseWorkload": "P1D",
          "location": { "@type": "Place", "name": "Bursa" }
        }
      }
    },
    {
      "@type": "ListItem",
      "position": 3,
      "item": {
        "@type": "Course",
        "name": "RoadCraft — İleri Sürüş Teknikleri Eğitimi",
        "description": "Gerçek yolda ileri sürüş eğitimi. Yol okuma, pozisyon ve güvenlik stratejisini sahada uygulama. 1 tam gün, yaklaşık 250 km, maksimum 6 kişi.",
        "provider": { "@id": ORGANIZATION_ID },
        "inLanguage": "tr",
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "onsite",
          "courseWorkload": "P1D",
          "location": { "@type": "Place", "name": "Bursa" }
        }
      }
    },
    {
      "@type": "ListItem",
      "position": 4,
      "item": {
        "@type": "Course",
        "name": "TrailCraft — Offroad Hakimiyet Eğitimi",
        "description": "Off-road temel teknikleri: zemin geçişleri, denge, yokuş iniş-çıkış ve doğada sürüş hakimiyeti. 1 tam gün off-road, maksimum 6 kişi.",
        "provider": { "@id": ORGANIZATION_ID },
        "inLanguage": "tr",
        "hasCourseInstance": {
          "@type": "CourseInstance",
          "courseMode": "onsite",
          "courseWorkload": "P1D",
          "location": { "@type": "Place", "name": "Bursa" }
        }
      }
    }
  ]
};

export const organizationSchema: JsonLdNode = {
  "@context": "https://schema.org",
  ...organizationNode
};

export const personSchema: JsonLdNode = {
  "@context": "https://schema.org",
  ...personNode
};

export const coursesSchema: JsonLdNode = {
  "@context": "https://schema.org",
  ...coursesNode
};

export const structuredDataGraph: JsonLdNode = {
  "@context": "https://schema.org",
  "@graph": [organizationNode, personNode, coursesNode]
};

export function JsonLd({ data }: { data: JsonLdNode }): ReactElement {
  const payload = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: payload }}
    />
  );
}

export function ProRideJsonLd(): ReactElement {
  return <JsonLd data={structuredDataGraph} />;
}

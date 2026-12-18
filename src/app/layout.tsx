import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { MobileActionBar } from "@/components/MobileActionBar";
import { SITE } from "@/lib/site-data";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.siteUrl),
  title: {
    default: "Aux Quatre Pat' — Toilettage & Animalerie de 200 m² à Lavaur (81)",
    template: "%s | Aux Quatre Pat' Lavaur",
  },
  description:
    "Salon de toilettage canin & félin depuis 1991, animalerie de 200 m² (+3 000 références, croquettes Bab'in, Royal Canin, Ownat, Click & Collect 30 min) et espace apiculture au 36 Avenue du Pont Saint-Roch à Lavaur.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE.siteUrl,
    siteName: SITE.fullName,
    title: "Aux Quatre Pat' — Toilettage & Animalerie à Lavaur (81500)",
    description:
      "Toilettage chiens & chats depuis 1991, animalerie 200 m² (+3 000 réf.), croquettes Click & Collect 30 min et espace apiculture à Lavaur.",
    images: [
      {
        url: "/images/magasin-vue-ensemble-1.jpg",
        width: 1400,
        height: 1050,
        alt: "Intérieur boisé et verdoyant de l'animalerie Aux Quatre Pat' à Lavaur",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["PetStore", "LocalBusiness"],
  name: SITE.fullName,
  legalName: SITE.legalName,
  url: SITE.siteUrl,
  image: `${SITE.siteUrl}/images/magasin-vue-ensemble-1.jpg`,
  logo: `${SITE.siteUrl}/images/logo-aux-quatre-pat-header.png`,
  telephone: SITE.phoneIntl,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.street,
    postalCode: SITE.postalCode,
    addressLocality: SITE.city,
    addressCountry: "FR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SITE.geo.lat,
    longitude: SITE.geo.lng,
  },
  hasMap: SITE.googleMapsUrl,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "12:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "14:00",
      closes: "18:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "09:00",
      closes: "12:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "14:30",
      closes: "17:30",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: SITE.rating.numericValue,
    reviewCount: SITE.rating.count,
    bestRating: "5",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${fraunces.variable} ${dmSans.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#F7F4EE] pb-20 text-[#231F1C] md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}

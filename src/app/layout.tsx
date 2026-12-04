import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import { Plus_Jakarta_Sans, Bodoni_Moda, Raleway } from "next/font/google";
import { SEO_CONFIG, SERVICE_PAGES } from "@/config/seo";
import { Analytics } from "@vercel/analytics/next";

// Font pairing: Bodoni Moda (Didone) for headings, Plus Jakarta Sans for UI & body
const bodyFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
// Raleway: clean, widely tracked uppercase for navigation
const navFont = Raleway({
  subsets: ["latin"],
  variable: "--font-nav",
  display: "swap",
  weight: ["400", "500"],
});
const displayFont = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"], // optical sizing keeps hairlines crisp at every size
});

const siteName = SEO_CONFIG.businessName;
const baseUrl = SEO_CONFIG.baseUrl;
const defaultDesc = SEO_CONFIG.description;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${siteName} | Lubbock, Texas Photographer`,
    template: `%s | ${siteName}`,
  },
  description: defaultDesc,
  applicationName: siteName,
  // Note: Google ignores the keywords meta tag; rankings come from visible
  // page content, titles, links, and the Google Business Profile.
  keywords: [
    "Lubbock photographer",
    "Lubbock wedding photographer",
    "Texas Tech graduation photographer",
    "Lubbock portrait photographer",
    "West Texas photographer",
    "Texas wedding photographer",
    "Shutter Unit",
  ],
  authors: [{ name: "Shutter Unit" }],
  creator: "Shutter Unit",
  publisher: "Shutter Unit",
  openGraph: {
    type: "website",
    url: baseUrl,
    siteName,
    title: `${siteName} | Lubbock, Texas Photographer`,
    description: defaultDesc,
    locale: "en_US",
    images: [
      {
        url: `/optimized/hero/hero1.jpg`,
        width: 1200,
        height: 800,
        alt: `${siteName} portfolio cover`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@shutterunit", // update if a real handle exists
    title: `${siteName} | Lubbock, Texas Photographer`,
    description: defaultDesc,
    images: [
      {
        url: `/optimized/hero/hero1.jpg`,
        alt: `${siteName} portfolio cover`,
      },
    ],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: siteName,
        description: defaultDesc,
        inLanguage: "en-US",
        publisher: { "@id": `${baseUrl}/#business` },
      },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": `${baseUrl}/#business`,
        name: siteName,
        url: baseUrl,
        image: `${baseUrl}/optimized/hero/hero1.jpg`,
        logo: `${baseUrl}/favicon.ico`,
        description: defaultDesc,
        email: SEO_CONFIG.email,
        ...(SEO_CONFIG.phone ? { telephone: SEO_CONFIG.phone } : {}),
        address: {
          "@type": "PostalAddress",
          addressLocality: SEO_CONFIG.location.city,
          addressRegion: SEO_CONFIG.location.stateCode,
          addressCountry: SEO_CONFIG.location.countryCode,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: SEO_CONFIG.location.latitude,
          longitude: SEO_CONFIG.location.longitude,
        },
        areaServed: SEO_CONFIG.serviceAreas.map((name) => ({
          "@type": ["Texas", "West Texas", "South Plains"].includes(name)
            ? "AdministrativeArea"
            : "City",
          name,
        })),
        founder: { "@id": `${baseUrl}/about#fortunes-efe` },
        sameAs: [
          SEO_CONFIG.socialLinks.instagram,
          SEO_CONFIG.socialLinks.facebook,
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Photography services",
          itemListElement: [
            ...SERVICE_PAGES.map((page) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: page.label,
                url: `${baseUrl}${page.href}`,
              },
            })),
          ],
        },
      },
      {
        "@type": "Person",
        "@id": `${baseUrl}/about#fortunes-efe`,
        name: "Fortunes Efe",
        jobTitle: "Photographer",
        homeLocation: {
          "@type": "City",
          name: "Lubbock",
          containedInPlace: { "@type": "State", name: "Texas" },
        },
        url: `${baseUrl}/about`,
        worksFor: { "@id": `${baseUrl}/#business` },
        knowsAbout: [
          "Wedding photography",
          "Portrait photography",
          "Editorial photography",
          "Skin tone care in photography",
          "Graduation photography",
          "Headshot photography",
        ],
      },
    ],
  };

  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable} ${navFont.variable}`}>
      <head>
        <meta name="theme-color" content="#ffffff" />
        <script
          id="site-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="flex flex-col min-h-screen bg-white text-neutral-900 antialiased font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import LocalServicePage, {
  type LocalServicePageContent,
} from "../components/local-service-page";
import { SEO_CONFIG } from "@/config/seo";

const content: LocalServicePageContent = {
  slug: "midland-odessa-photographer",
  eyebrow: "Photography in Midland & Odessa, Texas",
  title: "Midland and Odessa Photographer for Weddings and Portraits",
  introduction: [
    "Shutter Unit has roots in the Permian Basin and continues to photograph weddings, engagements, graduations, and portraits in Midland and Odessa. Based in Lubbock, Fortunes Efe travels to clients across West Texas who want cinematic, editorial photographs with honest emotion.",
    "The Permian Basin's flat horizons, big sunsets, and strong midday sun call for careful timing. Sessions are planned around golden hour, wind, and heat so the light works for you—not against you.",
  ],
  image: "/optimized/weddings/DSC08761.webp",
  imageAlt: "Bride and groom outdoors at a West Texas wedding photographed by Shutter Unit",
  portfolioHref: "/weddings",
  portfolioLabel: "View wedding portfolio",
  highlights: [
    {
      title: "Weddings in the Basin",
      body: "Full-day and intimate wedding coverage in Midland, Odessa, and nearby towns, with documentary moments and editorial portraits.",
    },
    {
      title: "Graduation and portraits",
      body: "Senior, college, and professional portraits for students and graduates of Midland College, Odessa College, UT Permian Basin, and local high schools.",
    },
    {
      title: "Clear travel planning",
      body: "Travel from Lubbock is planned and listed clearly in your quote, so there are no surprises. Multi-session days can be coordinated for families and friends.",
    },
  ],
  planningTitle: "Permian Basin sessions, planned for the light.",
  planning: [
    {
      title: "Time it for golden hour",
      body: "Open land means very little natural shade. The hour before sunset gives warm, even light and calmer temperatures, especially from late spring through summer.",
    },
    {
      title: "Use the wide horizon",
      body: "Wide skies, downtown architecture, and desert landscape all photograph beautifully. We choose a location that fits your style and is practical to reach.",
    },
    {
      title: "Book with travel in mind",
      body: "Reach out early so travel days can be scheduled. Pairing a session with other bookings in the area can make dates more flexible.",
    },
  ],
  locations: [
    "Midland",
    "Odessa",
    "Downtown Midland",
    "UT Permian Basin",
    "Monahans Sandhills",
    "Big Spring",
  ],
  faqs: [
    {
      question: "Are you based in Midland or Lubbock?",
      answer:
        "Shutter Unit is based in Lubbock and travels to Midland, Odessa, and the wider Permian Basin for weddings and sessions.",
    },
    {
      question: "Is there a travel fee for Midland or Odessa?",
      answer:
        "Travel is included clearly in your quote based on the date, location, and length of coverage. Ask when you inquire and it will be spelled out before you book.",
    },
    {
      question: "Do you photograph weddings in Midland and Odessa?",
      answer:
        "Yes. Wedding, elopement, and engagement coverage is available throughout the Permian Basin. Share your venue and timeline to check availability.",
    },
  ],
  related: [
    { href: "/lubbock-wedding-photographer", label: "Lubbock wedding photographer" },
    { href: "/texas-wedding-photographer", label: "Texas wedding photographer" },
  ],
  areaServed: [
    { name: "Midland", type: "City" },
    { name: "Odessa", type: "City" },
    { name: "Big Spring", type: "City" },
    { name: "Permian Basin", type: "AdministrativeArea" },
  ],
  areaEyebrow: "Serving the Permian Basin",
  areaHeading: "From Lubbock to Midland, Odessa, and beyond.",
  areaBody:
    "Sessions and weddings are available across Midland, Odessa, Big Spring, and the surrounding Permian Basin, with travel from Lubbock planned into every quote.",
  faqTitle: "Midland & Odessa photography FAQ",
};

export const metadata: Metadata = {
  title: "Midland & Odessa Photographer | Weddings & Portraits",
  description:
    "Wedding, engagement, graduation, and portrait photographer serving Midland, Odessa, and the Permian Basin, TX. Cinematic, editorial photos with true skin tones.",
  alternates: { canonical: `/${content.slug}` },
  openGraph: {
    title: "Midland & Odessa Photographer | Shutter Unit",
    description:
      "Cinematic wedding and portrait photography across Midland, Odessa, and the Permian Basin.",
    url: `${SEO_CONFIG.baseUrl}/${content.slug}`,
    images: [{ url: content.image, alt: content.imageAlt }],
  },
};

export default function Page() {
  return <LocalServicePage content={content} />;
}

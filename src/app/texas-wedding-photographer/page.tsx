import type { Metadata } from "next";
import LocalServicePage, {
  type LocalServicePageContent,
} from "../components/local-service-page";
import { SEO_CONFIG } from "@/config/seo";

const content: LocalServicePageContent = {
  slug: "texas-wedding-photographer",
  eyebrow: "Wedding photography across Texas",
  title: "Texas Wedding Photographer for Cinematic, Honest Celebrations",
  introduction: [
    "Texas weddings range from Hill Country vineyards and Dallas ballrooms to Houston cultural celebrations and quiet West Texas ranches. Shutter Unit is based in Lubbock and travels across the state to photograph weddings with documentary honesty, editorial portraits, and color that stays true to every complexion.",
    "Whether you are planning a large multicultural celebration, a destination weekend, or a small ceremony somewhere meaningful, the approach is the same: understand what matters to you, plan a timeline that respects the light, and photograph the day as it actually felt.",
  ],
  image: "/optimized/weddings/eunice-100.jpg",
  imageAlt: "Bride and groom in an editorial wedding portrait by Shutter Unit, Texas wedding photographer",
  portfolioHref: "/weddings",
  portfolioLabel: "View wedding portfolio",
  highlights: [
    {
      title: "Multicultural weddings",
      body: "Traditional attire, multiple ceremonies, and family customs deserve a photographer who asks questions and plans ahead. Skin-tone care is central to every gallery.",
    },
    {
      title: "Travel across Texas",
      body: "Coverage is available statewide. Travel is planned and quoted clearly so you can compare options with confidence.",
    },
    {
      title: "Documentary plus editorial",
      body: "Real moments documented with restraint, and polished portraits made with calm, efficient direction—without taking over your day.",
    },
  ],
  planningTitle: "One approach, wherever you marry in Texas.",
  planning: [
    {
      title: "Start with your story",
      body: "We talk through your families, traditions, venue, and the moments that matter most. That conversation shapes the coverage recommendation and the shot plan.",
    },
    {
      title: "Plan for Texas light and weather",
      body: "Summer heat, spring storms, and fast sunsets vary across the state. Timeline guidance protects portrait time and builds in a weather backup.",
    },
    {
      title: "Arrive prepared",
      body: "For travel weddings, venue details, vendor contacts, and family lists are gathered ahead of time so the day starts calm and organized.",
    },
  ],
  locations: [
    "Lubbock",
    "Midland–Odessa",
    "Amarillo",
    "Dallas–Fort Worth",
    "Austin & Hill Country",
    "Houston",
    "San Antonio",
  ],
  faqs: [
    {
      question: "Do you travel for weddings outside West Texas?",
      answer:
        "Yes. Shutter Unit photographs weddings across Texas and accepts destination weddings beyond the state. Travel is included clearly in your proposal.",
    },
    {
      question: "Do you have experience with cultural and multicultural weddings?",
      answer:
        "Fortunes has photographed couples across many cultures and backgrounds and pays close attention to traditions, attire, and family dynamics. Share your plans in the inquiry so the coverage can be built around them.",
    },
    {
      question: "How far ahead should we book a Texas wedding photographer?",
      answer:
        "Popular spring and fall weekends book well in advance. Reach out as soon as you have a date and venue. If your date is soon, inquire anyway.",
    },
  ],
  related: [
    { href: "/lubbock-wedding-photographer", label: "Lubbock wedding photographer" },
    { href: "/lubbock-elopement-photographer", label: "Lubbock elopements" },
    { href: "/midland-odessa-photographer", label: "Midland & Odessa photographer" },
  ],
  areaServed: [
    { name: "Texas", type: "AdministrativeArea" },
    { name: "Lubbock", type: "City" },
    { name: "Dallas", type: "City" },
    { name: "Austin", type: "City" },
    { name: "Houston", type: "City" },
    { name: "San Antonio", type: "City" },
  ],
  areaEyebrow: "Based in Lubbock, traveling statewide",
  areaHeading: "From the South Plains to the Gulf Coast.",
  areaBody:
    "Weddings are photographed across Texas, from West Texas ranches and the Panhandle to the major metros and Hill Country. Every proposal includes clear travel details.",
  faqTitle: "Texas wedding photography FAQ",
};

export const metadata: Metadata = {
  title: "Texas Wedding Photographer | Cinematic & Multicultural",
  description:
    "Lubbock-based wedding photographer traveling across Texas: Dallas, Austin, Houston, San Antonio, and West Texas. Documentary, editorial, skin-tone-true photos.",
  alternates: { canonical: `/${content.slug}` },
  openGraph: {
    title: "Texas Wedding Photographer | Shutter Unit",
    description:
      "Cinematic, honest wedding photography across Texas, based in Lubbock.",
    url: `${SEO_CONFIG.baseUrl}/${content.slug}`,
    images: [{ url: content.image, alt: content.imageAlt }],
  },
};

export default function Page() {
  return <LocalServicePage content={content} />;
}

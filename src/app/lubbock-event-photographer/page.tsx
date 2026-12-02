import type { Metadata } from "next";
import LocalServicePage, {
  type LocalServicePageContent,
} from "../components/local-service-page";
import { SEO_CONFIG } from "@/config/seo";

const content: LocalServicePageContent = {
  slug: "lubbock-event-photographer",
  eyebrow: "Event & concert photography in Lubbock, Texas",
  title: "Lubbock Event and Concert Photographer with a Cinematic Eye",
  introduction: [
    "Lubbock has a deep live-music history and an event calendar full of shows, parties, launches, and cultural celebrations. Shutter Unit photographs events and concerts in Lubbock with the same cinematic approach used for weddings: atmosphere first, then the people, then the details that tell the story later.",
    "Coverage works for artists and venues who need promotional images, organizers who need marketing photos for next year, and hosts who want their celebration remembered well. Low light, colored stage lighting, and crowded rooms are handled with care so skin tones stay true and the energy comes through.",
  ],
  image: "/optimized/hero/hero6.jpg",
  imageAlt: "Concert crowd under festival lights, photographed by Shutter Unit in West Texas",
  portfolioHref: "/#recent-work",
  portfolioLabel: "See recent work",
  highlights: [
    {
      title: "Live music",
      body: "Stage, crowd, and close artist frames that feel immersive—useful for press, social media, and booking. Set-based coverage that respects venue and artist rules.",
    },
    {
      title: "Celebrations",
      body: "Birthdays, milestone parties, and cultural celebrations photographed in a documentary style, with a few organized group photos for the family album.",
    },
    {
      title: "Brand and community events",
      body: "Launches, pop-ups, and community gatherings documented for marketing: wide establishing shots, people engaging, and the details your sponsors want to see.",
    },
  ],
  planningTitle: "Coverage planned around what happens on the night.",
  planning: [
    {
      title: "Share the run of show",
      body: "Send the schedule, key moments, and VIPs or performers who must be photographed. That list becomes the shot plan, so nothing important happens while the camera is elsewhere.",
    },
    {
      title: "Confirm access and rules",
      body: "Venues and artists often limit where and when photographers can shoot. Credentials, photo-pit rules, and flash limits are confirmed before the event.",
    },
    {
      title: "Plan the delivery",
      body: "If you need images for same-week promotion, tell me in advance. A selection of highlights can be prioritized before the full edited gallery.",
    },
  ],
  locations: [
    "Lubbock",
    "Depot District",
    "Downtown Lubbock",
    "Texas Tech University",
    "South Plains",
    "Midland–Odessa",
  ],
  faqs: [
    {
      question: "Do you photograph concerts at Lubbock venues?",
      answer:
        "Yes, for artists, venues, and promoters. Coverage follows each venue's photography policy. Include the venue, set times, and how the photos will be used in your inquiry.",
    },
    {
      question: "What kinds of private events do you cover?",
      answer:
        "Milestone birthdays, cultural celebrations, parties, and similar gatherings. For corporate or very large events, share the details and I will confirm whether the scope is a good fit.",
    },
    {
      question: "How quickly do we get event photos?",
      answer:
        "Turnaround depends on the size of the event. If you need a small set of highlights quickly for promotion, mention it when booking so it can be planned.",
    },
  ],
  related: [
    { href: "/lubbock-headshot-photographer", label: "Lubbock headshots & branding" },
    { href: "/lubbock-portrait-photographer", label: "Lubbock portrait photography" },
  ],
  faqTitle: "Lubbock event photography FAQ",
};

export const metadata: Metadata = {
  title: "Lubbock Event & Concert Photographer",
  description:
    "Concert, live music, celebration, and brand event photography in Lubbock, TX. Cinematic low-light coverage with true skin tones for artists, venues, and hosts.",
  alternates: { canonical: `/${content.slug}` },
  openGraph: {
    title: "Lubbock Event & Concert Photographer | Shutter Unit",
    description:
      "Atmospheric event and live music photography in Lubbock and West Texas.",
    url: `${SEO_CONFIG.baseUrl}/${content.slug}`,
    images: [{ url: content.image, alt: content.imageAlt }],
  },
};

export default function Page() {
  return <LocalServicePage content={content} />;
}

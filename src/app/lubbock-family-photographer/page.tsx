import type { Metadata } from "next";
import LocalServicePage, {
  type LocalServicePageContent,
} from "../components/local-service-page";
import { SEO_CONFIG } from "@/config/seo";

const content: LocalServicePageContent = {
  slug: "lubbock-family-photographer",
  eyebrow: "Family & couples photography in Lubbock, Texas",
  title: "Lubbock Family and Couples Photographer for Real Connection",
  introduction: [
    "The photographs families keep for decades are rarely the ones where everyone stared at the camera on command. They are the ones with a real laugh, a hand on a shoulder, or a child mid-spin. Shutter Unit photographs families and couples in Lubbock with gentle direction and plenty of room for the way you actually are together.",
    "Sessions work for anniversaries, couples who simply want beautiful photos together, growing families, extended-family reunions, and visits home to West Texas. Every gallery is edited for warm, natural color and careful skin tones, so everyone in the frame looks like themselves.",
  ],
  image: "/optimized/portraits/a-i-13.jpg",
  imageAlt: "Couple embracing at golden hour, photographed by Shutter Unit in West Texas",
  portfolioHref: "/portraits",
  portfolioLabel: "View portrait portfolio",
  highlights: [
    {
      title: "Prompts, not stiff poses",
      body: "Simple prompts—walk together, whisper something, pick up the little one—create movement and genuine expressions, with a few classic posed frames for the wall.",
    },
    {
      title: "Every complexion done right",
      body: "Mixed families and couples with different skin tones are lit and edited intentionally so nobody is washed out or lost in shadow.",
    },
    {
      title: "Paced for kids and grandparents",
      body: "Sessions move at the speed of the youngest and the oldest people in the group, with breaks built in and the must-have groupings photographed first.",
    },
  ],
  planningTitle: "Relaxed sessions, thoughtfully planned.",
  planning: [
    {
      title: "Pick a time with good light",
      body: "In West Texas, the hour before sunset usually gives the softest light and calmest temperatures. In summer we may start later; on windy spring days we plan for sheltered spots.",
    },
    {
      title: "Coordinate, don't match",
      body: "Choose a palette of two or three colors and let everyone wear different pieces within it. Avoid large logos and busy small patterns. You will receive simple outfit guidance before the session.",
    },
    {
      title: "List the groupings that matter",
      body: "Send a short list of must-have combinations—grandparents with grandkids, siblings, each household—so they are photographed efficiently while everyone is fresh.",
    },
  ],
  locations: [
    "Lubbock",
    "Lubbock Memorial Arboretum",
    "Mackenzie Park",
    "Ransom Canyon",
    "Wolfforth",
    "Shallowater",
  ],
  faqs: [
    {
      question: "How many people can be in a family session?",
      answer:
        "Sessions are available for couples, small families, and larger extended-family groups. Include the number of people and households when you inquire so the right amount of time is planned.",
    },
    {
      question: "What if my kids won't cooperate?",
      answer:
        "That is normal and expected. The session is paced with short activities and breaks, and some of the best frames come from the in-between moments. You won't be rushed.",
    },
    {
      question: "Can we do our session at home?",
      answer:
        "Yes. In-home lifestyle sessions can be beautiful and very personal. Outdoor locations around Lubbock are also available; we choose based on light, comfort, and your family's style.",
    },
    {
      question: "Do you photograph anniversary or couples sessions?",
      answer:
        "Yes. Couples sessions work for anniversaries, vow renewals, date-night photos, or simply because you want great photos together. They are less formal than engagement shoots and fully tailored to you.",
    },
  ],
  related: [
    { href: "/lubbock-engagement-photographer", label: "Lubbock engagement photos" },
    { href: "/lubbock-portrait-photographer", label: "Lubbock portrait photography" },
  ],
  faqTitle: "Lubbock family photo FAQ",
};

export const metadata: Metadata = {
  title: "Lubbock Family Photographer | Family & Couples Photos",
  description:
    "Natural, relaxed family and couples photography in Lubbock, TX. Anniversaries, extended family, and in-home sessions with warm color and careful skin tones.",
  alternates: { canonical: `/${content.slug}` },
  openGraph: {
    title: "Lubbock Family & Couples Photographer | Shutter Unit",
    description:
      "Relaxed family and couples sessions in Lubbock and across the South Plains.",
    url: `${SEO_CONFIG.baseUrl}/${content.slug}`,
    images: [{ url: content.image, alt: content.imageAlt }],
  },
};

export default function Page() {
  return <LocalServicePage content={content} />;
}

import type { Metadata } from "next";
import LocalServicePage, {
  type LocalServicePageContent,
} from "../components/local-service-page";
import { SEO_CONFIG } from "@/config/seo";

const content: LocalServicePageContent = {
  slug: "lubbock-headshot-photographer",
  eyebrow: "Headshots & personal branding in Lubbock, Texas",
  title: "Lubbock Headshot Photographer for Professionals and Creatives",
  introduction: [
    "A headshot is often the first impression you make—on LinkedIn, a company website, a residency or graduate-school application, a speaker page, or a listing. It should look like you on a confident day, not like a stiff school photo. Shutter Unit creates professional headshots and personal branding photography in Lubbock that feel polished, current, and human.",
    "Fortunes Efe gives clear, specific direction—chin, shoulders, expression, posture—so you never have to guess what to do with your hands. Skin tones are lit and edited with care, which matters when your photo will be seen at every size from a thumbnail to a banner.",
  ],
  image: "/optimized/portraits/cap-1.jpg",
  imageAlt: "Studio portrait on a blue backdrop by Shutter Unit, Lubbock headshot photographer",
  portfolioHref: "/portraits",
  portfolioLabel: "View portrait portfolio",
  highlights: [
    {
      title: "Headshots that sound like you",
      body: "Approachable for a healthcare profile, sharp for a corporate bio, bolder for a creative portfolio. We decide on the tone before the session so the expressions fit where the photo will live.",
    },
    {
      title: "Personal branding sets",
      body: "Beyond the headshot: working shots, environmental portraits, and detail frames that give your website, social channels, and press kit a cohesive visual identity.",
    },
    {
      title: "Students and new professionals",
      body: "Graduating from Texas Tech, Texas Tech University Health Sciences Center, or another program? Headshots for job applications, residencies, and professional profiles can be added to a graduation session or booked on their own.",
    },
  ],
  planningTitle: "A short session with a long shelf life.",
  planning: [
    {
      title: "Decide where the photos will be used",
      body: "A LinkedIn crop, a website hero banner, and a printed program all need different framing. Tell me where the images are going and I will shoot vertical, horizontal, and tight crops with room for text when needed.",
    },
    {
      title: "Choose wardrobe and background",
      body: "Solid, well-fitted clothing in colors you feel good in usually works best. We choose between a clean backdrop and an on-location background—an office, downtown Lubbock street, or a place connected to your work—based on your field.",
    },
    {
      title: "Direction, review, and delivery",
      body: "Expect steady coaching and quick check-ins on the back of the camera so you can see progress during the session. Final images are retouched naturally—blemishes softened, texture kept—so you still look like yourself in person.",
    },
  ],
  locations: [
    "Lubbock",
    "Texas Tech University",
    "TTUHSC",
    "Downtown Lubbock",
    "Wolfforth",
    "Midland–Odessa",
  ],
  faqs: [
    {
      question: "How long does a headshot session take?",
      answer:
        "Individual headshot sessions are short and focused. Personal branding sessions with several looks or locations take longer. Share what you need and the session length will be recommended in your quote.",
    },
    {
      question: "Can you photograph headshots for a whole team or office?",
      answer:
        "Yes. Team headshots can be photographed on-site in Lubbock with a consistent background and lighting so every person on your website matches. Include your team size and location when you inquire.",
    },
    {
      question: "I'm awkward in front of the camera. Will that show?",
      answer:
        "Most people feel that way. The session is built around specific, step-by-step direction and short breaks, so expressions relax naturally. You will see images as we go and can adjust together.",
    },
    {
      question: "Do you retouch headshots?",
      answer:
        "Yes. Retouching is natural: temporary blemishes and stray hairs are cleaned up while skin texture and your real features are kept. Skin tone is corrected carefully for accurate, healthy color.",
    },
  ],
  related: [
    { href: "/lubbock-portrait-photographer", label: "Lubbock portrait photography" },
    { href: "/lubbock-graduation-photographer", label: "Lubbock graduation photos" },
  ],
  faqTitle: "Lubbock headshot FAQ",
};

export const metadata: Metadata = {
  title: "Lubbock Headshot Photographer | Professional & Branding",
  description:
    "Professional headshots and personal branding photos in Lubbock, TX. LinkedIn, team, healthcare, and creative headshots with natural retouching and skin-tone care.",
  alternates: { canonical: `/${content.slug}` },
  openGraph: {
    title: "Lubbock Headshot Photographer | Shutter Unit",
    description:
      "Polished, human headshots and personal branding photography in Lubbock and West Texas.",
    url: `${SEO_CONFIG.baseUrl}/${content.slug}`,
    images: [{ url: content.image, alt: content.imageAlt }],
  },
};

export default function Page() {
  return <LocalServicePage content={content} />;
}

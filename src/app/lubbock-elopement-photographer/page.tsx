import type { Metadata } from "next";
import LocalServicePage, {
  type LocalServicePageContent,
} from "../components/local-service-page";
import { SEO_CONFIG } from "@/config/seo";

const content: LocalServicePageContent = {
  slug: "lubbock-elopement-photographer",
  eyebrow: "Elopement & courthouse wedding photography in Lubbock, Texas",
  title: "Lubbock Elopement Photographer for Small, Meaningful Weddings",
  introduction: [
    "Not every wedding needs a ballroom and two hundred guests. Elopements, courthouse ceremonies, and micro weddings put all the attention on the two of you—and they deserve photographs just as considered as any large celebration. Shutter Unit photographs intimate weddings in Lubbock and across West Texas with the same editorial care as full wedding days.",
    "Coverage can be as short as the ceremony and a portrait session afterward, or include getting ready, a small dinner, and a sunset walk. Wide West Texas skies, canyon edges, and quiet lakeshores make a striking backdrop for a day that is fully yours.",
  ],
  image: "/optimized/recents/n1.jpg",
  imageAlt: "Bride and groom on a lakeside dock during an intimate West Texas wedding by Shutter Unit",
  portfolioHref: "/weddings",
  portfolioLabel: "View wedding portfolio",
  highlights: [
    {
      title: "Courthouse to canyon",
      body: "A ceremony downtown followed by portraits somewhere with open sky is a classic Lubbock elopement. We plan both so the day flows without rushing.",
    },
    {
      title: "Micro weddings",
      body: "A dozen or so guests, a backyard or private dining room, and time to actually talk to everyone. Coverage is documentary first, with portraits woven in.",
    },
    {
      title: "Help with the logistics",
      body: "Light, timing, location ideas, wind and weather backups, and a realistic schedule—so the only decision on the day is to enjoy it.",
    },
  ],
  planningTitle: "Small wedding, big intention.",
  planning: [
    {
      title: "Handle the license early",
      body: "In Texas, a marriage license generally has a waiting period after it is issued before the ceremony can take place, with some exceptions. Check the current requirements with the Lubbock County Clerk well ahead of your date.",
    },
    {
      title: "Choose your portrait spot",
      body: "We pick a location for the light and the feeling you want—open prairie, canyon edges, a lake, or downtown textures. Some parks and lakes charge entry or have photography rules; those are confirmed during planning.",
    },
    {
      title: "Plan around West Texas weather",
      body: "Spring wind and summer heat are real. Golden-hour timing, a sheltered backup, and a second date option for portraits keep the day stress-free.",
    },
  ],
  locations: [
    "Lubbock",
    "Ransom Canyon",
    "Buffalo Springs Lake",
    "Downtown Lubbock",
    "Caprock Canyons",
    "Palo Duro Canyon",
  ],
  faqs: [
    {
      question: "Do you photograph courthouse weddings in Lubbock?",
      answer:
        "Yes. Courthouse coverage can include the ceremony itself and a portrait session nearby or at a second location afterward. Share your appointment time and the number of guests when you inquire.",
    },
    {
      question: "How much coverage does an elopement need?",
      answer:
        "Many elopements need only a couple of hours: the ceremony plus portraits. Add time if you want getting-ready photos, a celebration dinner, or travel to a scenic spot. Coverage is quoted for your plan, not a fixed package.",
    },
    {
      question: "Will you travel for an elopement outside Lubbock?",
      answer:
        "Yes. Elopements at canyons and state parks around the Panhandle and West Texas, and destinations across Texas, are welcome. Travel is listed clearly in your proposal.",
    },
    {
      question: "Can you also film our elopement?",
      answer:
        "Film and motion options depend on the date and scope. Mention that you are interested in video when you inquire.",
    },
  ],
  related: [
    { href: "/lubbock-wedding-photographer", label: "Lubbock wedding photographer" },
    { href: "/lubbock-engagement-photographer", label: "Lubbock engagement photos" },
  ],
  areaEyebrow: "Lubbock, the Panhandle & beyond",
  areaHeading: "Big skies for small weddings.",
  areaBody:
    "Elopements are available throughout Lubbock and the South Plains, with travel to canyons, state parks, and destinations across Texas. Locations are chosen for light, privacy, access, and how you want the day to feel.",
  faqTitle: "Lubbock elopement FAQ",
};

export const metadata: Metadata = {
  title: "Lubbock Elopement Photographer | Courthouse & Micro Weddings",
  description:
    "Elopement, courthouse, and micro wedding photography in Lubbock, TX and West Texas canyons. Planning help, editorial portraits, and natural, cinematic color.",
  alternates: { canonical: `/${content.slug}` },
  openGraph: {
    title: "Lubbock Elopement Photographer | Shutter Unit",
    description:
      "Intimate elopements, courthouse ceremonies, and micro weddings in Lubbock and across West Texas.",
    url: `${SEO_CONFIG.baseUrl}/${content.slug}`,
    images: [{ url: content.image, alt: content.imageAlt }],
  },
};

export default function Page() {
  return <LocalServicePage content={content} />;
}

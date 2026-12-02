import Link from "next/link";
import { SERVICE_PAGES } from "@/config/seo";

// Visible, location-specific copy for the homepage plus links to every
// service/location page. Gives search engines real local context and passes
// homepage authority to the landing pages.
export default function LocalIntro() {
  return (
    <section className="px-6 py-16 md:px-10 md:py-24 lg:px-16">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
            Photographer in Lubbock, Texas
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold leading-tight md:text-5xl">
            Based in Lubbock. Photographing stories across Texas.
          </h2>
          <div className="mt-6 space-y-4 leading-8 text-neutral-600">
            <p>
              Shutter Unit is the photography studio of Fortunes Efe, a
              Lubbock, Texas photographer known for cinematic weddings,
              editorial portraits, and careful, true-to-life skin tones. From
              Texas Tech graduation photos and engagement sessions to full
              wedding days and professional headshots, every session is planned
              around West Texas light and the people in front of the camera.
            </p>
            <p>
              Sessions are available throughout Lubbock and the South
              Plains—Wolfforth, Shallowater, Slaton, Levelland, and Ransom
              Canyon—with travel to Midland, Odessa, Amarillo, and
              weddings anywhere in Texas.
            </p>
          </div>
        </div>
        <nav
          aria-label="Photography services and areas"
          className="lg:col-span-5 lg:col-start-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
            Services & areas
          </p>
          <ul className="mt-5 divide-y divide-neutral-200 border-y border-neutral-200">
            {SERVICE_PAGES.map((page) => (
              <li key={page.href}>
                <Link
                  href={page.href}
                  className="flex items-center justify-between py-3 text-neutral-800 transition hover:text-black"
                >
                  <span>{page.label}</span>
                  <span aria-hidden="true" className="text-neutral-400">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

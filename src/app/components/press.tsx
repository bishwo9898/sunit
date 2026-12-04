import {
  Bodoni_Moda,
  Caveat,
  Cormorant_Garamond,
  Syne,
} from "next/font/google";

// Typographic wordmarks (not official logo files), unified in one tone so the
// row reads as a single calm band. Only list outlets that genuinely featured
// Shutter Unit's work.
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: false,
});
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600"],
  style: ["italic"],
  display: "swap",
  preload: false,
});
const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500"],
  display: "swap",
  preload: false,
});
const syne = Syne({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
  preload: false,
});

const outlets = [
  {
    name: "Vogue",
    mark: (
      <span
        className={`${bodoni.className} text-[1.9rem] font-medium uppercase tracking-[0.06em] md:text-[2.15rem]`}
      >
        Vogue
      </span>
    ),
  },
  {
    name: "BellaNaija",
    mark: (
      <span
        className={`${cormorant.className} text-[1.75rem] italic md:text-[2rem]`}
      >
        BellaNaija
      </span>
    ),
  },
  {
    name: "Brides",
    mark: (
      <span
        className={`${bodoni.className} text-[1.6rem] uppercase tracking-[0.14em] md:text-[1.8rem]`}
      >
        Brides
      </span>
    ),
  },
  {
    name: "The Knot",
    mark: (
      <span
        className={`${caveat.className} text-[2.1rem] lowercase md:text-[2.4rem]`}
      >
        the knot
      </span>
    ),
  },
  {
    name: "Immersive Studios",
    mark: (
      <span
        className={`${syne.className} flex flex-col items-center text-[0.8rem] font-bold uppercase leading-[1.15] tracking-[0.28em] md:text-[0.85rem]`}
      >
        <span>Immersive</span>
        <span className="tracking-[0.46em]">Studios</span>
      </span>
    ),
  },
  {
    name: "Outwest",
    mark: (
      <span className="font-sans text-[1.05rem] font-extrabold uppercase tracking-[0.32em] md:text-[1.15rem]">
        Outwest
      </span>
    ),
  },
];

export default function Press() {
  return (
    <section
      aria-labelledby="press-heading"
      className="border-b border-neutral-100 bg-white px-6 py-14 md:px-10 md:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center gap-5 md:gap-8">
          <span aria-hidden="true" className="h-px flex-1 bg-neutral-200" />
          <h2
            id="press-heading"
            className="text-[11px] font-semibold uppercase tracking-[0.32em] text-neutral-500"
          >
            Recognized by
          </h2>
          <span aria-hidden="true" className="h-px flex-1 bg-neutral-200" />
        </div>

        <ul className="mt-10 grid grid-cols-2 items-center gap-x-6 gap-y-10 sm:grid-cols-3 md:mt-14 lg:grid-cols-6 lg:gap-x-4">
          {outlets.map((outlet) => (
            <li
              key={outlet.name}
              className="flex h-12 items-center justify-center whitespace-nowrap text-neutral-500 transition-colors duration-300 hover:text-neutral-900"
            >
              <span className="sr-only">{outlet.name}</span>
              <span aria-hidden="true">{outlet.mark}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

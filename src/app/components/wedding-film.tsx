"use client";

import { useEffect, useRef } from "react";

// Silent highlight loop cut from the Adriaana & Isaiah wedding film
// (letterbox removed, 1280×600, bitrate-capped for smooth streaming).
// Sources are in the server HTML with native autoplay, so the browser starts
// fetching and playing during page load instead of waiting for JavaScript.
const VIDEO_DESKTOP = "/video/wedding-film-loop.mp4";
const VIDEO_MOBILE = "/video/wedding-film-loop-mobile.mp4";
const POSTER = "/video/wedding-film-loop-poster.jpg";

type WeddingFilmProps = {
  /** Headline shown beside the film. Use "\n" for a line break. */
  title?: string;
};

export default function WeddingFilm({
  title = "The feeling\nbetween the frames.",
}: WeddingFilmProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true; // belt and braces for iOS autoplay

    // Respect users who ask the OS for reduced motion: hold the still poster.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
      return;
    }

    // Keep playing while on screen; pause off screen to save battery/CPU.
    // Buffering continues while paused, so playback resumes instantly.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const lines = title.split("\n");

  return (
    <section className="relative isolate overflow-hidden bg-neutral-950 py-16 text-white md:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            "radial-gradient(circle at 20% 10%, rgba(255,255,255,0.16), transparent 34%), radial-gradient(circle at 80% 75%, rgba(255,255,255,0.08), transparent 30%)",
        }}
      />
      <div className="pointer-events-none absolute inset-0 grain opacity-60" />

      <div className="relative mx-auto grid w-full max-w-[1600px] gap-10 px-4 sm:px-6 md:px-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16 lg:px-16">
        <div className="max-w-xl" data-aos="fade-up">
          <span aria-hidden="true" className="block h-px w-14 bg-white/40" />
          <h2 className="mt-8 font-display text-4xl font-medium italic leading-[1.08] text-white md:text-6xl">
            {lines.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h2>
        </div>

        <div className="relative">
          <div className="absolute -inset-x-4 bottom-0 top-10 bg-white/[0.03] blur-3xl" />
          <div className="relative overflow-hidden rounded-lg border border-white/10 bg-black shadow-[0_40px_120px_-55px_rgba(255,255,255,0.35)]">
            <video
              ref={videoRef}
              aria-hidden="true"
              className="block aspect-[32/15] w-full bg-black object-cover"
              poster={POSTER}
              muted
              loop
              playsInline
              autoPlay
              preload="auto"
              disablePictureInPicture
              disableRemotePlayback
              tabIndex={-1}
            >
              {/* Browsers pick the first matching source: phones get the lighter file */}
              <source media="(max-width: 767px)" src={VIDEO_MOBILE} type="video/mp4" />
              <source src={VIDEO_DESKTOP} type="video/mp4" />
            </video>
            {/* Soft vignette + a quiet "rolling" light, no words needed */}
            <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_90px_rgba(0,0,0,0.4)]" />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-4 flex h-2 w-2 md:left-5 md:top-5"
            >
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white/90" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

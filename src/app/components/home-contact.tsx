"use client";

import Image from "next/image";
import { FaInstagram } from "react-icons/fa";
import { SEO_CONFIG } from "@/config/seo";
import { SERVICE_OPTIONS, useInquiryForm } from "./use-inquiry-form";

const inputClass =
  "w-full rounded-none border-0 border-b border-white/45 bg-transparent px-0 py-2.5 text-base text-white placeholder:text-white/50 transition [color-scheme:dark] focus:border-white focus:shadow-[0_1px_0_0_#fff] focus:outline-none";

function Field({
  id,
  label,
  required,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[15px] font-light text-white">
        {label}
        {required && (
          <span className="ml-2 text-[11px] text-white/65">(required)</span>
        )}
      </label>
      {children}
    </div>
  );
}

export default function HomeContact() {
  const { formRef, status, errorMsg, onSubmit } = useInquiryForm();

  return (
    <section
      id="inquire"
      aria-labelledby="home-contact-heading"
      className="relative isolate -mb-10 overflow-hidden bg-neutral-950 text-white"
    >
      <Image
        src="/optimized/weddings/n10.jpg"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[60%_35%] grayscale"
      />
      {/* Darker behind the form, lighter over the couple */}
      <div className="absolute inset-0 -z-10 bg-black/60 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/55 lg:to-black/35" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />

      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 md:px-12 md:py-28 lg:min-h-[54rem] lg:grid-cols-12 lg:gap-10 lg:px-16">
        {/* Heading block: first on mobile, bottom-right on desktop */}
        <div className="lg:col-span-4 lg:col-start-9 lg:self-end lg:pb-4">
          <h2
            id="home-contact-heading"
            className="font-display text-3xl font-normal uppercase tracking-[0.32em] md:text-4xl"
          >
            Contact
          </h2>
          <a
            href={`mailto:${SEO_CONFIG.email}`}
            className="mt-5 inline-block text-sm text-white/75 underline-offset-4 transition hover:text-white hover:underline"
          >
            {SEO_CONFIG.email}
          </a>
          <div className="mt-8">
            <a
              href={SEO_CONFIG.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shutter Unit on Instagram (opens in a new tab)"
              className="inline-flex text-white/85 transition hover:text-white"
            >
              <FaInstagram className="h-5 w-5" />
            </a>
          </div>
        </div>

        <form
          ref={formRef}
          onSubmit={onSubmit}
          aria-describedby="home-form-status"
          className="space-y-10 lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:self-center"
        >
          <Field id="home_user_name" label="Name" required>
            <input
              id="home_user_name"
              name="user_name"
              required
              autoComplete="name"
              className={inputClass}
            />
          </Field>

          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            <Field id="home_user_email" label="Email" required>
              <input
                id="home_user_email"
                type="email"
                name="user_email"
                required
                autoComplete="email"
                className={inputClass}
              />
            </Field>
            <Field id="home_user_phone" label="Phone" required>
              <input
                id="home_user_phone"
                type="tel"
                name="user_phone"
                required
                autoComplete="tel"
                className={inputClass}
              />
            </Field>
          </div>

          <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
            <Field id="home_event_date" label="Date">
              <input
                id="home_event_date"
                type="text"
                name="event_date"
                placeholder="MM / DD / YYYY"
                autoComplete="off"
                className={inputClass}
              />
            </Field>
            <Field id="home_service_type" label="Session">
              <select
                id="home_service_type"
                name="service_type"
                defaultValue="Wedding"
                className={inputClass}
              >
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option} className="bg-neutral-900 text-white">
                    {option}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <Field id="home_location" label="Venue, city, state">
            <input
              id="home_location"
              name="location"
              className={inputClass}
            />
          </Field>

          <Field id="home_message" label="Leave a message" required>
            <textarea
              id="home_message"
              name="message"
              required
              rows={3}
              className={`${inputClass} resize-y`}
            />
          </Field>

          <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:gap-6">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center justify-center bg-white px-12 py-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-neutral-900 transition hover:bg-neutral-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-wait disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Submit"}
            </button>
            <div id="home-form-status" role="status" aria-live="polite">
              {status === "sent" && (
                <p className="text-sm text-white">
                  Thank you. Your message was sent.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-red-300">{errorMsg}</p>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

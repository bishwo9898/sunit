"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import emailjs from "@emailjs/browser";
import { SEO_CONFIG } from "@/config/seo";

const SERVICE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_c00qc38";
const TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_9wywbu6";
const PUBLIC_KEY =
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "3NscLatFm5Wsdzb6m";

const SERVICE_OPTIONS = [
  "Wedding",
  "Elopement / Courthouse",
  "Engagement",
  "Graduation",
  "Portraits",
  "Headshots / Branding",
  "Family / Couples",
  "Concert / Event",
  "Other",
];

// Underline-only inputs: quiet at rest, clear focus state for keyboard users.
const inputClass =
  "w-full rounded-none border-b border-neutral-300 bg-transparent px-0 py-3 text-base text-neutral-900 placeholder:text-neutral-500 transition focus:border-neutral-900 focus:shadow-[0_1px_0_0_#171717] focus:outline-none";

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
    <div className="flex flex-col">
      <label
        htmlFor={id}
        className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-600"
      >
        {label}
        {required && (
          <span className="ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
    </div>
  );
}

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [errorMsg, setErrorMsg] = useState<string>("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current || status === "sending") return;
    setStatus("sending");
    setErrorMsg("");
    try {
      await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        formRef.current,
        PUBLIC_KEY,
      );
      setStatus("sent");
      formRef.current.reset();
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(
        (err as { text?: string })?.text ||
          "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <div className="bg-white text-neutral-900">
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-12 md:px-12 md:py-20 lg:grid-cols-2 lg:gap-20 lg:px-20">
        <div className="lg:sticky lg:top-12 lg:self-start">
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl lg:aspect-[4/5]">
            <Image
              src="/optimized/contact/bride-groom-patio-twirl.jpg"
              alt="Groom twirling his laughing bride on a stone patio under string lights, photographed by Shutter Unit"
              fill
              priority
              sizes="(min-width: 1024px) 45vw, 92vw"
              className="object-cover object-[57%_50%]"
            />
          </div>
        </div>

        <div className="lg:py-4">
          <h1 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-5xl">
            Let’s build something timeless.
          </h1>
          <p className="mt-5 max-w-md leading-7 text-neutral-600">
            Tell me about your day or session. I reply to every inquiry,
            usually within 24 hours.
          </p>

          <form
            ref={formRef}
            onSubmit={onSubmit}
            className="mt-12 space-y-9"
            aria-describedby="form-status"
          >
            <div className="grid gap-9 md:grid-cols-2">
              <Field id="user_name" label="Name" required>
                <input
                  id="user_name"
                  name="user_name"
                  required
                  autoComplete="name"
                  className={inputClass}
                />
              </Field>
              <Field id="user_email" label="Email" required>
                <input
                  id="user_email"
                  type="email"
                  name="user_email"
                  required
                  autoComplete="email"
                  className={inputClass}
                />
              </Field>
              <Field id="user_phone" label="Phone" required>
                <input
                  id="user_phone"
                  type="tel"
                  name="user_phone"
                  required
                  autoComplete="tel"
                  className={inputClass}
                />
              </Field>
              <Field id="service_type" label="Session">
                <select
                  id="service_type"
                  name="service_type"
                  defaultValue="Wedding"
                  className={inputClass}
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>
              <Field id="event_date" label="Date">
                <input
                  id="event_date"
                  type="date"
                  name="event_date"
                  className={inputClass}
                />
              </Field>
              <Field id="location" label="Location">
                <input
                  id="location"
                  type="text"
                  name="location"
                  placeholder="City or venue"
                  className={inputClass}
                />
              </Field>
            </div>

            <Field id="message" label="Message" required>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                className={`${inputClass} resize-y`}
              />
            </Field>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center justify-center rounded-full bg-neutral-900 px-10 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : "Send inquiry"}
              </button>
              <div id="form-status" role="status" aria-live="polite">
                {status === "sent" && (
                  <p className="text-sm font-medium text-emerald-700">
                    Thank you. Your message was sent.
                  </p>
                )}
                {status === "error" && (
                  <p className="text-sm font-medium text-red-700">
                    {errorMsg}
                  </p>
                )}
              </div>
            </div>
          </form>

          <p className="mt-16 border-t border-neutral-200 pt-6 text-sm text-neutral-600">
            Or reach out directly:{" "}
            <a
              href={`mailto:${SEO_CONFIG.email}`}
              className="text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900"
            >
              {SEO_CONFIG.email}
            </a>
            {" · "}
            <a
              href={SEO_CONFIG.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-900 underline decoration-neutral-300 underline-offset-4 hover:decoration-neutral-900"
            >
              Instagram
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}

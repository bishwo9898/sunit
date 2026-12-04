"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

// Single EmailJS pipeline shared by every inquiry form on the site.
// Core fields the EmailJS template already renders:
// user_name, user_email, user_phone, service_type, event_date, location, message.
const SERVICE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_c00qc38";
const TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_9wywbu6";
const PUBLIC_KEY =
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "3NscLatFm5Wsdzb6m";

export const SERVICE_OPTIONS = [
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

// Extra fields that the EmailJS template may not reference yet. Every field is
// sent as its own template variable, and any filled-in extras are also appended
// to `message`, so they always reach the inbox even before the template is
// updated in the EmailJS dashboard.
const EXTRA_FIELDS: Array<{ name: string; label: string }> = [
  { name: "wedding_venue", label: "Wedding venue" },
  { name: "planner_company", label: "Wedding planner company" },
  { name: "social_handle", label: "Social media handle" },
  { name: "videography_interest", label: "Interested in videography" },
];

function buildParams(form: HTMLFormElement) {
  const params: Record<string, string> = {};
  new FormData(form).forEach((value, key) => {
    params[key] = typeof value === "string" ? value.trim() : "";
  });

  const extras = EXTRA_FIELDS.filter(({ name }) => params[name]).map(
    ({ name, label }) => `${label}: ${params[name]}`,
  );
  if (extras.length) {
    const details = `— Additional details —\n${extras.join("\n")}`;
    params.message = params.message
      ? `${params.message}\n\n${details}`
      : details;
  }
  return params;
}

export type InquiryStatus = "idle" | "sending" | "sent" | "error";

export function useInquiryForm() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [status, setStatus] = useState<InquiryStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current || status === "sending") return;
    setStatus("sending");
    setErrorMsg("");
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        buildParams(formRef.current),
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

  return { formRef, status, errorMsg, onSubmit };
}

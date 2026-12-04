"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

// Single EmailJS pipeline shared by every inquiry form on the site.
// Forms must use the field names the EmailJS template expects:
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
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY);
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

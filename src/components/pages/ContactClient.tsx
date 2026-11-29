"use client";

import React, { useState } from "react";
import { Mail, Send, CheckCircle2 } from "lucide-react";
import { SITE_CONFIG } from "@/config/site.config";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";
import { InputField } from "@/components/ui/InputField";

export function ContactClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setSubmitted(true);

    const subject = encodeURIComponent(
      `[ClayTools Feedback] from ${name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 pb-12 sm:px-6 sm:pt-8">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F3FF] px-3 py-1 text-xs font-extrabold text-[#0369A1] dark:bg-[#1E3752] dark:text-[#7DD3FC]">
        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Get in Touch</span>
      </div>

      <h1 className="mt-2 text-3xl font-black tracking-tight text-[#1E1B3A] sm:text-4xl dark:text-white">
        Contact ClayTools
      </h1>
      <p className="mt-2 text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
        Have an idea for a new calculator, spotted an edge case, or want to say
        hi? Send us a note.
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-12">
        <ClayCard className="md:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <InputField
              label="Your Name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Alex Morgan"
            />
            <InputField
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex@example.com"
            />

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="contact-message"
                className="text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us which tool or feature you'd love to see..."
                className="clay-input w-full resize-y px-3.5 py-2.5 text-base font-bold text-[#1E1B3A] placeholder:font-semibold placeholder:text-[#767196] sm:text-sm dark:text-white dark:placeholder:text-[#9690BC]"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="text-xs font-bold text-[#BE123C] dark:text-[#FDA4AF]"
              >
                {error}
              </p>
            )}

            {submitted && (
              <div className="flex items-center gap-2 rounded-2xl bg-[#E4F8EC] p-3 text-xs font-extrabold text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  Prepared your email draft! If your mail client didn&apos;t
                  open, copy our address on the right.
                </span>
              </div>
            )}

            <ClayButton type="submit" withArrow>
              <span className="inline-flex items-center gap-2">
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Compose Email</span>
              </span>
            </ClayButton>
          </form>
        </ClayCard>

        <ClayCard className="flex flex-col justify-between md:col-span-5">
          <div>
            <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
              Direct Email
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed font-semibold text-[#5E597B] dark:text-[#B4AED6]">
              Because ClayTools v1 runs 100% client-side with no backend server,
              submitting the form opens your preferred email app directly.
            </p>
            <div className="mt-4 rounded-2xl bg-[#F8F6FF] p-4 dark:bg-[#1B1735]">
              <p className="text-xs font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
                Support Address
              </p>
              <p className="mt-1 text-base font-black text-[#593CE0] dark:text-[#C4B5FD]">
                {SITE_CONFIG.contactEmail}
              </p>
            </div>
          </div>

          <div className="mt-5">
            <CopyButton
              text={SITE_CONFIG.contactEmail}
              label="Copy Email Address"
            />
          </div>
        </ClayCard>
      </div>
    </div>
  );
}

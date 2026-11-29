"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, Send, ShieldCheck, UserCheck } from "lucide-react";
import { SITE_CONFIG } from "@/config/site.config";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";
import { InputField } from "@/components/ui/InputField";
import { UnitSelect } from "@/components/ui/UnitSelect";

const TOPICS = [
  { value: "General Inquiry", label: "General Inquiry" },
  { value: "New Tool Request", label: "New Tool / Feature Request" },
  { value: "Bug or Formula Report", label: "Bug Report or Formula Check" },
  { value: "Business & Sponsorship", label: "Partnership / Sponsorship" },
];

export function ContactClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(TOPICS[0].value);
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Please complete your name, email address, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setSubmitted(true);

    const subject = encodeURIComponent(
      `[ClayTools - ${topic}] from ${name.trim()}`
    );
    const body = encodeURIComponent(
      `Topic: ${topic}\nName: ${name.trim()}\nReply-To: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${SITE_CONFIG.contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 pb-10 sm:px-6 sm:pt-8">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F3FF] px-3 py-1 text-xs font-extrabold text-[#0369A1] dark:bg-[#1E3752] dark:text-[#7DD3FC]">
        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Contact Us</span>
      </div>

      <h1 className="mt-2 text-2xl font-black tracking-tight text-[#1E1B3A] sm:text-4xl dark:text-white">
        Get in Touch with {SITE_CONFIG.name}
      </h1>
      <p className="mt-2 text-sm leading-relaxed font-semibold text-[#5E597B] sm:text-base dark:text-[#B4AED6]">
        Have a suggestion for a new calculator, spotted an edge case, or want
        to connect about partnerships? Send a direct message to{" "}
        <strong className="font-extrabold text-[#1E1B3A] dark:text-white">
          {SITE_CONFIG.creator}
        </strong>
        .
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-12">
        <ClayCard className="md:col-span-7">
          <h2 className="mb-4 text-lg font-black text-[#1E1B3A] dark:text-white">
            Send a Message
          </h2>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <UnitSelect
              label="Subject / Topic"
              value={topic}
              options={TOPICS}
              onChange={(e) => setTopic(e.target.value)}
            />

            <InputField
              label="Your Name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
            />
            <InputField
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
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
                placeholder="Share details about the tool, calculation scenario, or inquiry..."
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
                  Email draft ready! If your default mail app did not launch
                  automatically, copy our address on the right and email{" "}
                  {SITE_CONFIG.contactEmail} directly.
                </span>
              </div>
            )}

            <ClayButton type="submit" withArrow className="w-full sm:w-auto">
              <span className="inline-flex items-center gap-2">
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Compose Email</span>
              </span>
            </ClayButton>
          </form>
        </ClayCard>

        <ClayCard className="flex flex-col justify-between space-y-5 md:col-span-5">
          <div className="space-y-4">
            <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
              Direct Contact Details
            </h2>
            <p className="text-sm leading-relaxed font-semibold text-[#5E597B] dark:text-[#B4AED6]">
              Because {SITE_CONFIG.name} operates 100% in your browser without
              collecting form submissions on any server, sending a message opens
              your preferred email client addressed directly to our creator.
            </p>

            <div className="space-y-3 rounded-2xl bg-[#F8F6FF] p-4 dark:bg-[#1B1735]">
              <div className="flex items-center gap-2.5">
                <UserCheck className="h-4 w-4 shrink-0 text-[#593CE0] dark:text-[#C4B5FD]" aria-hidden="true" />
                <div>
                  <p className="text-[11px] font-extrabold tracking-wider text-[#615B80] uppercase dark:text-[#B4AED6]">
                    Created By
                  </p>
                  <p className="text-sm font-black text-[#1E1B3A] dark:text-white">
                    {SITE_CONFIG.creator}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#7C5CFC]/10 pt-3 dark:border-[#A78BFA]/15">
                <p className="text-[11px] font-extrabold tracking-wider text-[#615B80] uppercase dark:text-[#B4AED6]">
                  Official Email
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="mt-0.5 block break-all text-sm font-black text-[#593CE0] hover:underline dark:text-[#C4B5FD]"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-2xl bg-[#E4F8EC]/70 p-3.5 text-xs leading-relaxed font-semibold text-[#15803D] dark:bg-[#1D3E2E]/60 dark:text-[#86EFAC]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Tip: Please avoid sending confidential passwords or financial
                account numbers when sharing bug reports.
              </span>
            </div>
          </div>

          <CopyButton
            text={SITE_CONFIG.contactEmail}
            label="Copy Email Address"
            className="w-full justify-center"
          />
        </ClayCard>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { UserRoundPlus } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";

const FIRST = ["Jordan", "Aarav", "Priya", "Sophia", "Liam", "Neha", "Ethan", "Zoe"];
const LAST = ["Sharma", "Walker", "Patel", "Bennett", "Nair", "Brooks", "Kapoor", "Reid"];
const STREETS = ["Oakridge Ave", "Lavender Ln", "Maple Terrace", "Cedar Park Blvd", "Harbor View Rd"];
const CITIES = ["Austin, TX 78701", "Bengaluru, KA 560001", "Toronto, ON M5V", "London, SW1A 1AA", "Seattle, WA 98101"];

function buildSyntheticIdentity() {
  const f = FIRST[Math.floor(Math.random() * FIRST.length)];
  const l = LAST[Math.floor(Math.random() * LAST.length)];
  const num = 100 + Math.floor(Math.random() * 899);
  const st = STREETS[Math.floor(Math.random() * STREETS.length)];
  const city = CITIES[Math.floor(Math.random() * CITIES.length)];
  return {
    fullName: `${f} ${l}`,
    email: `${f.toLowerCase()}.${l.toLowerCase()}${num % 97}@example.test`,
    phone: `+1 (555) 019-${String(1000 + (num * 11) % 9000)}`,
    address: `${num} ${st}, ${city}`,
  };
}

export default function FakeIdentityGenerator() {
  const [profile, setProfile] = useState(buildSyntheticIdentity);
  const [animKey, setAnimKey] = useState(0);

  const regenerate = () => {
    setAnimKey((k) => k + 1);
    setProfile(buildSyntheticIdentity());
  };

  const jsonSummary = JSON.stringify(profile, null, 2);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 flex flex-col justify-between space-y-4">
        <div>
          <span className="inline-block rounded-full bg-[#FFF3DC] px-3 py-1 text-[11px] font-extrabold text-[#B45309] dark:bg-[#443118] dark:text-[#FDE047]">
            Synthetic QA Test Data
          </span>
          <h2 className="mt-2 text-lg font-black text-[#1E1B3A] dark:text-white">
            Developer Test Profile
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
            Generates RFC-reserved placeholder data (`example.test`, 555 numbers) strictly for UI and form testing.
          </p>
        </div>
        <ClayButton onClick={regenerate} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <UserRoundPlus className="h-4 w-4" aria-hidden="true" />
            <span>Generate New Identity</span>
          </span>
        </ClayButton>
      </ClayCard>

      <ClayCard className="md:col-span-7 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Synthetic Record
          </h2>
          <CopyButton text={jsonSummary} label="Copy JSON" />
        </div>

        <div key={animKey} className="animate-clay-reveal grid gap-2.5">
          {[
            { label: "Full Name", val: profile.fullName },
            { label: "Test Email", val: profile.email },
            { label: "Test Phone", val: profile.phone },
            { label: "Sample Address", val: profile.address },
          ].map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-3 rounded-2xl bg-[#F8F6FF] px-4 py-3 dark:bg-[#1B1735]"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
                  {row.label}
                </p>
                <p className="truncate text-sm font-black text-[#1E1B3A] dark:text-white">
                  {row.val}
                </p>
              </div>
              <CopyButton text={row.val} label="Copy" />
            </div>
          ))}
        </div>
      </ClayCard>
    </div>
  );
}

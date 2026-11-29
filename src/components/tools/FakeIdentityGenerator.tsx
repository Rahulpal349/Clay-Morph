"use client";

import { useEffect, useState } from "react";
import { UserRoundPlus } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";

type Region = "indian" | "global";

interface IdentityRecord {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  cityStatePin: string;
}

const IN_FIRST = [
  "Aarav",
  "Priya",
  "Rohan",
  "Ananya",
  "Kabir",
  "Neha",
  "Vikram",
  "Sneha",
  "Siddharth",
  "Kavya",
  "Dev",
  "Tanvi",
];
const IN_LAST = [
  "Sharma",
  "Patel",
  "Kulkarni",
  "Nair",
  "Iyer",
  "Verma",
  "Deshmukh",
  "Kapoor",
  "Joshi",
  "Chatterjee",
  "Reddy",
  "Bansal",
];
const IN_AREAS = [
  "100 Feet Road, Indiranagar",
  "14th Lane, Pali Hill, Bandra West",
  "Sector V, Salt Lake City",
  "Lane 6, Koregaon Park",
  "Road No. 36, Jubilee Hills",
  "Block C, Hauz Khas Enclave",
  "LB Road, Adyar",
  "CG Road, Navrangpura",
  "Malviya Nagar, Sector 4",
  "gomti Nagar Extension, Vibhuti Khand",
];
const IN_CITIES = [
  "Bengaluru, Karnataka 560038",
  "Mumbai, Maharashtra 400050",
  "Kolkata, West Bengal 700091",
  "Pune, Maharashtra 411001",
  "Hyderabad, Telangana 500033",
  "New Delhi, Delhi 110016",
  "Chennai, Tamil Nadu 600020",
  "Ahmedabad, Gujarat 380009",
  "Jaipur, Rajasthan 302017",
  "Lucknow, Uttar Pradesh 226010",
];

const GL_FIRST = ["Jordan", "Sophia", "Liam", "Ethan", "Zoe", "Maya", "Noah", "Chloe"];
const GL_LAST = ["Walker", "Bennett", "Brooks", "Reid", "Foster", "Hayes", "Carter", "Price"];
const GL_STREETS = ["Oakridge Ave", "Lavender Ln", "Maple Terrace", "Cedar Park Blvd", "Harbor View Rd"];
const GL_CITIES = ["Austin, TX 78701", "Toronto, ON M5V", "London, SW1A 1AA", "Seattle, WA 98101"];

const INITIAL_IN: IdentityRecord = {
  fullName: "Aarav Sharma",
  email: "aarav.sharma24@example.test",
  phone: "+91 98000 10420 (QA Mock)",
  address: "Flat 304, Shanti Niketan Residency, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038",
  cityStatePin: "Bengaluru, Karnataka 560038",
};

function buildSyntheticIdentity(region: Region): IdentityRecord {
  if (region === "indian") {
    const f = IN_FIRST[Math.floor(Math.random() * IN_FIRST.length)];
    const l = IN_LAST[Math.floor(Math.random() * IN_LAST.length)];
    const locIdx = Math.floor(Math.random() * IN_CITIES.length);
    const flat = 101 + Math.floor(Math.random() * 790);
    const bldgNum = 12 + Math.floor(Math.random() * 88);
    const tag = 10 + Math.floor(Math.random() * 89);
    const area = IN_AREAS[locIdx].replace(/^gomti/, "Gomti");
    const cityStatePin = IN_CITIES[locIdx];
    const tail = String(10000 + Math.floor(Math.random() * 89999));
    return {
      fullName: `${f} ${l}`,
      email: `${f.toLowerCase()}.${l.toLowerCase()}${tag}@example.test`,
      phone: `+91 98000 ${tail} (QA Mock)`,
      address: `Flat ${flat}, Plot ${bldgNum}, ${area}, ${cityStatePin}`,
      cityStatePin,
    };
  }

  const f = GL_FIRST[Math.floor(Math.random() * GL_FIRST.length)];
  const l = GL_LAST[Math.floor(Math.random() * GL_LAST.length)];
  const num = 100 + Math.floor(Math.random() * 899);
  const st = GL_STREETS[Math.floor(Math.random() * GL_STREETS.length)];
  const city = GL_CITIES[Math.floor(Math.random() * GL_CITIES.length)];
  return {
    fullName: `${f} ${l}`,
    email: `${f.toLowerCase()}.${l.toLowerCase()}${num % 97}@example.test`,
    phone: `+1 (555) 019-${String(1000 + ((num * 11) % 9000))}`,
    address: `${num} ${st}, ${city}`,
    cityStatePin: city,
  };
}

export default function FakeIdentityGenerator() {
  const [region, setRegion] = useState<Region>("indian");
  const [profile, setProfile] = useState<IdentityRecord>(INITIAL_IN);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setProfile(buildSyntheticIdentity("indian"));
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const regenerate = (nextRegion = region) => {
    setAnimKey((k) => k + 1);
    setProfile(buildSyntheticIdentity(nextRegion));
  };

  const jsonSummary = JSON.stringify(profile, null, 2);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <span className="inline-block rounded-full bg-[#FFF3DC] px-3 py-1 text-[11px] font-extrabold text-[#B45309] dark:bg-[#443118] dark:text-[#FDE047]">
            Synthetic QA Test Data
          </span>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Region Preset
          </h2>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "indian", label: "🇮🇳 India (PIN & +91)" },
                { id: "global", label: "🌍 US / UK / Global" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setRegion(opt.id);
                  regenerate(opt.id);
                }}
                className={`min-h-10 cursor-pointer rounded-full px-3.5 py-1 text-xs font-extrabold ${
                  region === opt.id
                    ? "bg-[#6D4AF6] text-white"
                    : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <p className="text-xs font-semibold text-[#5E597B] dark:text-[#B4AED6]">
            Generates realistic QA names, PIN codes, cities &amp; RFC placeholder contacts (`example.test`) strictly for UI testing.
          </p>
        </div>

        <ClayButton onClick={() => regenerate(region)} className="w-full" withArrow>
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
            { label: "City / State / PIN", val: profile.cityStatePin },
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

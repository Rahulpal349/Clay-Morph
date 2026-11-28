"use client";

import { useEffect, useState } from "react";
import { Globe, Plus, Trash2 } from "lucide-react";
import { POPULAR_TIMEZONES } from "@/lib/calculators/converters";
import { ClayCard } from "@/components/ui/ClayCard";
import { UnitSelect } from "@/components/ui/UnitSelect";

const DEFAULT_ZONES = [
  "America/New_York",
  "Europe/London",
  "Asia/Kolkata",
  "Asia/Tokyo",
  "Australia/Sydney",
  "UTC",
];

export default function WorldClock() {
  const [now, setNow] = useState(() => new Date());
  const [use24h, setUse24h] = useState(false);
  const [selectedZones, setSelectedZones] = useState<string[]>(DEFAULT_ZONES);
  const [addZone, setAddZone] = useState("America/Los_Angeles");

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleAdd = () => {
    if (!selectedZones.includes(addZone)) {
      setSelectedZones((prev) => [...prev, addZone]);
    }
  };

  return (
    <div className="space-y-6">
      <ClayCard>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF5D6] text-[#B45309] dark:bg-[#45381B] dark:text-[#FDE047]">
              <Globe className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-extrabold text-[#746E94] uppercase dark:text-[#A9A2CC]">
                Your Local Time
              </p>
              <p
                suppressHydrationWarning
                className="font-mono text-2xl font-black text-[#1E1B3A] tabular-nums dark:text-white"
              >
                {new Intl.DateTimeFormat("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                  second: "2-digit",
                  hour12: !use24h,
                }).format(now)}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-2">
            <div className="w-56">
              <UnitSelect
                label="Add City"
                value={addZone}
                options={POPULAR_TIMEZONES.map((z) => ({
                  value: z.id,
                  label: z.city,
                }))}
                onChange={(e) => setAddZone(e.target.value)}
              />
            </div>
            <button
              type="button"
              onClick={handleAdd}
              className="clay-cta flex h-11 cursor-pointer items-center gap-1.5 px-4 text-xs font-extrabold"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>Add</span>
            </button>
            <button
              type="button"
              onClick={() => setUse24h((v) => !v)}
              className="h-11 cursor-pointer rounded-2xl bg-[#ECE8FF] px-4 text-xs font-extrabold text-[#6246EA] dark:bg-[#2E2759] dark:text-[#C4B5FD]"
            >
              {use24h ? "24h" : "12h"}
            </button>
          </div>
        </div>
      </ClayCard>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {selectedZones.map((tz) => {
          const meta = POPULAR_TIMEZONES.find((p) => p.id === tz);
          const timeText = new Intl.DateTimeFormat("en-US", {
            timeZone: tz,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: !use24h,
          }).format(now);
          const dateText = new Intl.DateTimeFormat("en-US", {
            timeZone: tz,
            weekday: "short",
            month: "short",
            day: "numeric",
          }).format(now);

          return (
            <ClayCard key={tz} className="relative" padding="md">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-base font-black text-[#1E1B3A] dark:text-white">
                    {meta?.city ?? tz}
                  </h2>
                  <p suppressHydrationWarning className="text-xs font-bold text-[#746E94] dark:text-[#A9A2CC]">
                    {dateText}
                  </p>
                </div>
                {selectedZones.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedZones((prev) => prev.filter((item) => item !== tz))
                    }
                    aria-label={`Remove ${meta?.city ?? tz}`}
                    className="cursor-pointer rounded-full p-1.5 text-[#8E89A8] hover:bg-[#FFE8F0] hover:text-[#BE185D] dark:hover:bg-[#462134]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <p
                suppressHydrationWarning
                className="mt-4 font-mono text-3xl font-black text-[#6246EA] tabular-nums dark:text-[#C4B5FD]"
              >
                {timeText}
              </p>
            </ClayCard>
          );
        })}
      </div>
    </div>
  );
}

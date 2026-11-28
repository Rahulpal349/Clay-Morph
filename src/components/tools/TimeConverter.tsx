"use client";

import { GenericUnitConverter } from "@/components/tools/shared/GenericUnitConverter";

export default function TimeConverter() {
  return (
    <GenericUnitConverter
      groupId="time"
      prefKey="time-converter"
      title="Duration"
      defaultValue="24"
      defaultFrom="hr"
      defaultTo="min"
      samples={["1", "24", "60", "365"]}
      presets={[
        { label: "hr → min", from: "hr", to: "min" },
        { label: "day → hr", from: "day", to: "hr" },
        { label: "yr → day", from: "yr", to: "day" },
        { label: "s → ms", from: "s", to: "ms" },
      ]}
    />
  );
}

"use client";

import { GenericUnitConverter } from "@/components/tools/shared/GenericUnitConverter";

export default function AreaConverter() {
  return (
    <GenericUnitConverter
      groupId="area"
      prefKey="area-converter"
      title="Area"
      defaultValue="100"
      defaultFrom="m2"
      defaultTo="ft2"
      samples={["1", "50", "100", "1000"]}
      presets={[
        { label: "m² → ft²", from: "m2", to: "ft2" },
        { label: "ac → ha", from: "ac", to: "ha" },
        { label: "km² → mi²", from: "km2", to: "mi2" },
      ]}
    />
  );
}

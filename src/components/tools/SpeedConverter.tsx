"use client";

import { GenericUnitConverter } from "@/components/tools/shared/GenericUnitConverter";

export default function SpeedConverter() {
  return (
    <GenericUnitConverter
      groupId="speed"
      prefKey="speed-converter"
      title="Velocity / Speed"
      defaultValue="100"
      defaultFrom="kmh"
      defaultTo="mph"
      samples={["10", "60", "100", "300"]}
      presets={[
        { label: "km/h → mph", from: "kmh", to: "mph" },
        { label: "mph → km/h", from: "mph", to: "kmh" },
        { label: "m/s → km/h", from: "mps", to: "kmh" },
        { label: "kn → km/h", from: "kn", to: "kmh" },
      ]}
    />
  );
}

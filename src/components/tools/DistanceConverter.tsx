"use client";

import { GenericUnitConverter } from "@/components/tools/shared/GenericUnitConverter";

export default function DistanceConverter() {
  return (
    <GenericUnitConverter
      groupId="distance"
      prefKey="distance-converter"
      title="Distance"
      defaultValue="10"
      defaultFrom="km"
      defaultTo="mi"
      samples={["1", "5", "10", "42.2", "100"]}
      presets={[
        { label: "km → mi", from: "km", to: "mi" },
        { label: "mi → km", from: "mi", to: "km" },
        { label: "nmi → km", from: "nmi", to: "km" },
      ]}
    />
  );
}

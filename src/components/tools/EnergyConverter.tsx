"use client";

import { GenericUnitConverter } from "@/components/tools/shared/GenericUnitConverter";

export default function EnergyConverter() {
  return (
    <GenericUnitConverter
      groupId="energy"
      prefKey="energy-converter"
      title="Energy"
      defaultValue="1000"
      defaultFrom="j"
      defaultTo="kcal"
      samples={["1", "100", "1000", "2000"]}
      presets={[
        { label: "kWh → MJ", from: "kwh", to: "mj" },
        { label: "kcal → kJ", from: "kcal", to: "kj" },
        { label: "BTU → kJ", from: "btu", to: "kj" },
      ]}
    />
  );
}

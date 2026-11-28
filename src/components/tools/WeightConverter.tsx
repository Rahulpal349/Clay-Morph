"use client";

import { GenericUnitConverter } from "@/components/tools/shared/GenericUnitConverter";

export default function WeightConverter() {
  return (
    <GenericUnitConverter
      groupId="weight"
      prefKey="weight-converter"
      title="Weight / Mass"
      defaultValue="70"
      defaultFrom="kg"
      defaultTo="lb"
      samples={["1", "10", "50", "100", "500"]}
      presets={[
        { label: "kg → lb", from: "kg", to: "lb" },
        { label: "lb → kg", from: "lb", to: "kg" },
        { label: "g → oz", from: "g", to: "oz" },
        { label: "st → kg", from: "st", to: "kg" },
      ]}
    />
  );
}

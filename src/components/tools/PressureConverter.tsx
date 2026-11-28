"use client";

import { GenericUnitConverter } from "@/components/tools/shared/GenericUnitConverter";

export default function PressureConverter() {
  return (
    <GenericUnitConverter
      groupId="pressure"
      prefKey="pressure-converter"
      title="Pressure"
      defaultValue="1"
      defaultFrom="atm"
      defaultTo="psi"
      samples={["1", "10", "100", "101.325"]}
      presets={[
        { label: "atm → psi", from: "atm", to: "psi" },
        { label: "bar → psi", from: "bar", to: "psi" },
        { label: "kPa → bar", from: "kpa", to: "bar" },
      ]}
    />
  );
}

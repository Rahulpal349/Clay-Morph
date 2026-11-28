"use client";

import { GenericUnitConverter } from "@/components/tools/shared/GenericUnitConverter";

export default function VolumeConverter() {
  return (
    <GenericUnitConverter
      groupId="volume"
      prefKey="volume-converter"
      title="Volume"
      defaultValue="2"
      defaultFrom="l"
      defaultTo="gal"
      samples={["1", "2", "10", "250", "1000"]}
      presets={[
        { label: "L → gal", from: "l", to: "gal" },
        { label: "mL → fl oz", from: "ml", to: "floz" },
        { label: "cup → mL", from: "cup", to: "ml" },
      ]}
    />
  );
}

import {
  LENGTH_UNITS,
  UnitDefinition,
  convertLinearUnit,
  convertToAllUnits,
} from "@/lib/units";
import { validateNumberInput } from "@/lib/validation";

export interface LengthConversionResult {
  inputValue: number;
  fromUnit: UnitDefinition;
  toUnit: UnitDefinition;
  convertedValue: number;
  /** Value of 1 fromUnit expressed in toUnit */
  unitRate: number;
  allConversions: Array<{ unit: UnitDefinition; value: number }>;
}

export function calculateLengthConversion(
  rawValue: string,
  fromUnitId: string,
  toUnitId: string
): { ok: true; result: LengthConversionResult } | { ok: false; error: string } {
  const parsed = validateNumberInput(rawValue, {
    label: "Length",
    required: true,
    allowNegative: false,
    allowZero: true,
    max: 1e15,
  });

  if (!parsed.valid || parsed.value === undefined) {
    return { ok: false, error: parsed.error ?? "Please enter a valid length." };
  }

  const fromUnit = LENGTH_UNITS.find((u) => u.id === fromUnitId);
  const toUnit = LENGTH_UNITS.find((u) => u.id === toUnitId);

  if (!fromUnit || !toUnit) {
    return { ok: false, error: "Please select valid length units." };
  }

  const convertedValue = convertLinearUnit(
    parsed.value,
    fromUnitId,
    toUnitId,
    LENGTH_UNITS
  );
  const unitRate = convertLinearUnit(1, fromUnitId, toUnitId, LENGTH_UNITS);
  const allConversions = convertToAllUnits(parsed.value, fromUnitId, LENGTH_UNITS);

  return {
    ok: true,
    result: {
      inputValue: parsed.value,
      fromUnit,
      toUnit,
      convertedValue,
      unitRate,
      allConversions,
    },
  };
}

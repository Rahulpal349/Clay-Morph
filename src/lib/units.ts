import { cleanFloat } from "@/lib/format";

/**
 * Data-driven unit conversion definitions and generic linear conversion engine.
 * Base unit for each group has factor = 1.
 */

export interface UnitDefinition {
  id: string;
  label: string;
  pluralLabel: string;
  symbol: string;
  /** Multiplier to convert 1 unit into the group's base unit */
  toBaseFactor: number;
  system: "metric" | "imperial" | "universal";
}

export interface UnitGroup {
  id: string;
  name: string;
  baseUnitId: string;
  units: UnitDefinition[];
}

export const LENGTH_UNITS: UnitDefinition[] = [
  { id: "mm", label: "Millimeter", pluralLabel: "Millimeters", symbol: "mm", toBaseFactor: 0.001, system: "metric" },
  { id: "cm", label: "Centimeter", pluralLabel: "Centimeters", symbol: "cm", toBaseFactor: 0.01, system: "metric" },
  { id: "m", label: "Meter", pluralLabel: "Meters", symbol: "m", toBaseFactor: 1, system: "metric" },
  { id: "km", label: "Kilometer", pluralLabel: "Kilometers", symbol: "km", toBaseFactor: 1000, system: "metric" },
  { id: "in", label: "Inch", pluralLabel: "Inches", symbol: "in", toBaseFactor: 0.0254, system: "imperial" },
  { id: "ft", label: "Foot", pluralLabel: "Feet", symbol: "ft", toBaseFactor: 0.3048, system: "imperial" },
  { id: "yd", label: "Yard", pluralLabel: "Yards", symbol: "yd", toBaseFactor: 0.9144, system: "imperial" },
  { id: "mi", label: "Mile", pluralLabel: "Miles", symbol: "mi", toBaseFactor: 1609.344, system: "imperial" },
];

export const DISTANCE_UNITS: UnitDefinition[] = [
  { id: "m", label: "Meter", pluralLabel: "Meters", symbol: "m", toBaseFactor: 1, system: "metric" },
  { id: "km", label: "Kilometer", pluralLabel: "Kilometers", symbol: "km", toBaseFactor: 1000, system: "metric" },
  { id: "mi", label: "Mile", pluralLabel: "Miles", symbol: "mi", toBaseFactor: 1609.344, system: "imperial" },
  { id: "nmi", label: "Nautical Mile", pluralLabel: "Nautical Miles", symbol: "nmi", toBaseFactor: 1852, system: "universal" },
  { id: "yd", label: "Yard", pluralLabel: "Yards", symbol: "yd", toBaseFactor: 0.9144, system: "imperial" },
  { id: "ft", label: "Foot", pluralLabel: "Feet", symbol: "ft", toBaseFactor: 0.3048, system: "imperial" },
];

export const WEIGHT_UNITS: UnitDefinition[] = [
  { id: "mg", label: "Milligram", pluralLabel: "Milligrams", symbol: "mg", toBaseFactor: 0.000001, system: "metric" },
  { id: "g", label: "Gram", pluralLabel: "Grams", symbol: "g", toBaseFactor: 0.001, system: "metric" },
  { id: "kg", label: "Kilogram", pluralLabel: "Kilograms", symbol: "kg", toBaseFactor: 1, system: "metric" },
  { id: "t", label: "Metric Ton", pluralLabel: "Metric Tons", symbol: "t", toBaseFactor: 1000, system: "metric" },
  { id: "oz", label: "Ounce", pluralLabel: "Ounces", symbol: "oz", toBaseFactor: 0.028349523125, system: "imperial" },
  { id: "lb", label: "Pound", pluralLabel: "Pounds", symbol: "lb", toBaseFactor: 0.45359237, system: "imperial" },
  { id: "st", label: "Stone", pluralLabel: "Stone", symbol: "st", toBaseFactor: 6.35029318, system: "imperial" },
];

export const AREA_UNITS: UnitDefinition[] = [
  { id: "mm2", label: "Square Millimeter", pluralLabel: "Square Millimeters", symbol: "mm²", toBaseFactor: 0.000001, system: "metric" },
  { id: "cm2", label: "Square Centimeter", pluralLabel: "Square Centimeters", symbol: "cm²", toBaseFactor: 0.0001, system: "metric" },
  { id: "m2", label: "Square Meter", pluralLabel: "Square Meters", symbol: "m²", toBaseFactor: 1, system: "metric" },
  { id: "ha", label: "Hectare", pluralLabel: "Hectares", symbol: "ha", toBaseFactor: 10000, system: "metric" },
  { id: "km2", label: "Square Kilometer", pluralLabel: "Square Kilometers", symbol: "km²", toBaseFactor: 1000000, system: "metric" },
  { id: "in2", label: "Square Inch", pluralLabel: "Square Inches", symbol: "in²", toBaseFactor: 0.00064516, system: "imperial" },
  { id: "ft2", label: "Square Foot", pluralLabel: "Square Feet", symbol: "ft²", toBaseFactor: 0.09290304, system: "imperial" },
  { id: "yd2", label: "Square Yard", pluralLabel: "Square Yards", symbol: "yd²", toBaseFactor: 0.83612736, system: "imperial" },
  { id: "ac", label: "Acre", pluralLabel: "Acres", symbol: "ac", toBaseFactor: 4046.8564224, system: "imperial" },
  { id: "mi2", label: "Square Mile", pluralLabel: "Square Miles", symbol: "mi²", toBaseFactor: 2589988.110336, system: "imperial" },
];

export const VOLUME_UNITS: UnitDefinition[] = [
  { id: "ml", label: "Milliliter", pluralLabel: "Milliliters", symbol: "mL", toBaseFactor: 0.001, system: "metric" },
  { id: "l", label: "Liter", pluralLabel: "Liters", symbol: "L", toBaseFactor: 1, system: "metric" },
  { id: "m3", label: "Cubic Meter", pluralLabel: "Cubic Meters", symbol: "m³", toBaseFactor: 1000, system: "metric" },
  { id: "tsp", label: "US Teaspoon", pluralLabel: "US Teaspoons", symbol: "tsp", toBaseFactor: 0.00492892159375, system: "imperial" },
  { id: "tbsp", label: "US Tablespoon", pluralLabel: "US Tablespoons", symbol: "tbsp", toBaseFactor: 0.01478676478125, system: "imperial" },
  { id: "floz", label: "US Fluid Ounce", pluralLabel: "US Fluid Ounces", symbol: "fl oz", toBaseFactor: 0.0295735295625, system: "imperial" },
  { id: "cup", label: "US Cup", pluralLabel: "US Cups", symbol: "cup", toBaseFactor: 0.2365882365, system: "imperial" },
  { id: "pt", label: "US Pint", pluralLabel: "US Pints", symbol: "pt", toBaseFactor: 0.473176473, system: "imperial" },
  { id: "qt", label: "US Quart", pluralLabel: "US Quarts", symbol: "qt", toBaseFactor: 0.946352946, system: "imperial" },
  { id: "gal", label: "US Gallon", pluralLabel: "US Gallons", symbol: "gal", toBaseFactor: 3.785411784, system: "imperial" },
];

export const SPEED_UNITS: UnitDefinition[] = [
  { id: "mps", label: "Meter per Second", pluralLabel: "Meters per Second", symbol: "m/s", toBaseFactor: 1, system: "metric" },
  { id: "kmh", label: "Kilometer per Hour", pluralLabel: "Kilometers per Hour", symbol: "km/h", toBaseFactor: 1 / 3.6, system: "metric" },
  { id: "mph", label: "Mile per Hour", pluralLabel: "Miles per Hour", symbol: "mph", toBaseFactor: 0.44704, system: "imperial" },
  { id: "fps", label: "Foot per Second", pluralLabel: "Feet per Second", symbol: "ft/s", toBaseFactor: 0.3048, system: "imperial" },
  { id: "kn", label: "Knot", pluralLabel: "Knots", symbol: "kn", toBaseFactor: 1852 / 3600, system: "universal" },
  { id: "mach", label: "Mach (ISA sea level)", pluralLabel: "Mach", symbol: "Ma", toBaseFactor: 340.29, system: "universal" },
];

export const TIME_UNITS: UnitDefinition[] = [
  { id: "ms", label: "Millisecond", pluralLabel: "Milliseconds", symbol: "ms", toBaseFactor: 0.001, system: "universal" },
  { id: "s", label: "Second", pluralLabel: "Seconds", symbol: "s", toBaseFactor: 1, system: "universal" },
  { id: "min", label: "Minute", pluralLabel: "Minutes", symbol: "min", toBaseFactor: 60, system: "universal" },
  { id: "hr", label: "Hour", pluralLabel: "Hours", symbol: "hr", toBaseFactor: 3600, system: "universal" },
  { id: "day", label: "Day", pluralLabel: "Days", symbol: "d", toBaseFactor: 86400, system: "universal" },
  { id: "wk", label: "Week", pluralLabel: "Weeks", symbol: "wk", toBaseFactor: 604800, system: "universal" },
  { id: "mo", label: "Avg Month (30.44d)", pluralLabel: "Avg Months", symbol: "mo", toBaseFactor: 2629746, system: "universal" },
  { id: "yr", label: "Gregorian Year", pluralLabel: "Years", symbol: "yr", toBaseFactor: 31556952, system: "universal" },
];

export const DATA_SIZE_DECIMAL_UNITS: UnitDefinition[] = [
  { id: "bit", label: "Bit", pluralLabel: "Bits", symbol: "b", toBaseFactor: 0.125, system: "universal" },
  { id: "byte", label: "Byte", pluralLabel: "Bytes", symbol: "B", toBaseFactor: 1, system: "universal" },
  { id: "kb", label: "Kilobyte (10³)", pluralLabel: "Kilobytes", symbol: "KB", toBaseFactor: 1e3, system: "metric" },
  { id: "mb", label: "Megabyte (10⁶)", pluralLabel: "Megabytes", symbol: "MB", toBaseFactor: 1e6, system: "metric" },
  { id: "gb", label: "Gigabyte (10⁹)", pluralLabel: "Gigabytes", symbol: "GB", toBaseFactor: 1e9, system: "metric" },
  { id: "tb", label: "Terabyte (10¹²)", pluralLabel: "Terabytes", symbol: "TB", toBaseFactor: 1e12, system: "metric" },
  { id: "pb", label: "Petabyte (10¹⁵)", pluralLabel: "Petabytes", symbol: "PB", toBaseFactor: 1e15, system: "metric" },
];

export const DATA_SIZE_BINARY_UNITS: UnitDefinition[] = [
  { id: "bit", label: "Bit", pluralLabel: "Bits", symbol: "b", toBaseFactor: 0.125, system: "universal" },
  { id: "byte", label: "Byte", pluralLabel: "Bytes", symbol: "B", toBaseFactor: 1, system: "universal" },
  { id: "kb", label: "Kibibyte (2¹⁰)", pluralLabel: "Kibibytes", symbol: "KiB", toBaseFactor: 1024, system: "universal" },
  { id: "mb", label: "Mebibyte (2²⁰)", pluralLabel: "Mebibytes", symbol: "MiB", toBaseFactor: 1024 ** 2, system: "universal" },
  { id: "gb", label: "Gibibyte (2³⁰)", pluralLabel: "Gibibytes", symbol: "GiB", toBaseFactor: 1024 ** 3, system: "universal" },
  { id: "tb", label: "Tebibyte (2⁴⁰)", pluralLabel: "Tebibytes", symbol: "TiB", toBaseFactor: 1024 ** 4, system: "universal" },
  { id: "pb", label: "Pebibyte (2⁵⁰)", pluralLabel: "Pebibytes", symbol: "PiB", toBaseFactor: 1024 ** 5, system: "universal" },
];

export const PRESSURE_UNITS: UnitDefinition[] = [
  { id: "pa", label: "Pascal", pluralLabel: "Pascals", symbol: "Pa", toBaseFactor: 1, system: "metric" },
  { id: "kpa", label: "Kilopascal", pluralLabel: "Kilopascals", symbol: "kPa", toBaseFactor: 1000, system: "metric" },
  { id: "mpa", label: "Megapascal", pluralLabel: "Megapascals", symbol: "MPa", toBaseFactor: 1000000, system: "metric" },
  { id: "bar", label: "Bar", pluralLabel: "Bars", symbol: "bar", toBaseFactor: 100000, system: "metric" },
  { id: "mbar", label: "Millibar", pluralLabel: "Millibars", symbol: "mbar", toBaseFactor: 100, system: "metric" },
  { id: "psi", label: "Pound per Sq Inch", pluralLabel: "PSI", symbol: "psi", toBaseFactor: 6894.757293168, system: "imperial" },
  { id: "atm", label: "Standard Atmosphere", pluralLabel: "Atmospheres", symbol: "atm", toBaseFactor: 101325, system: "universal" },
  { id: "mmhg", label: "Millimeter of Mercury", pluralLabel: "mmHg / Torr", symbol: "mmHg", toBaseFactor: 101325 / 760, system: "universal" },
];

export const ENERGY_UNITS: UnitDefinition[] = [
  { id: "j", label: "Joule", pluralLabel: "Joules", symbol: "J", toBaseFactor: 1, system: "metric" },
  { id: "kj", label: "Kilojoule", pluralLabel: "Kilojoules", symbol: "kJ", toBaseFactor: 1000, system: "metric" },
  { id: "mj", label: "Megajoule", pluralLabel: "Megajoules", symbol: "MJ", toBaseFactor: 1000000, system: "metric" },
  { id: "cal", label: "Small Calorie", pluralLabel: "Calories (cal)", symbol: "cal", toBaseFactor: 4.184, system: "universal" },
  { id: "kcal", label: "Kilocalorie (Food Cal)", pluralLabel: "Kilocalories", symbol: "kcal", toBaseFactor: 4184, system: "universal" },
  { id: "wh", label: "Watt-hour", pluralLabel: "Watt-hours", symbol: "Wh", toBaseFactor: 3600, system: "universal" },
  { id: "kwh", label: "Kilowatt-hour", pluralLabel: "Kilowatt-hours", symbol: "kWh", toBaseFactor: 3600000, system: "universal" },
  { id: "btu", label: "British Thermal Unit", pluralLabel: "BTU", symbol: "BTU", toBaseFactor: 1055.05585262, system: "imperial" },
  { id: "ftlb", label: "Foot-pound", pluralLabel: "Foot-pounds", symbol: "ft·lb", toBaseFactor: 1.35581794833, system: "imperial" },
];

export const UNIT_GROUPS: Record<string, UnitGroup> = {
  length: { id: "length", name: "Length", baseUnitId: "m", units: LENGTH_UNITS },
  distance: { id: "distance", name: "Distance", baseUnitId: "m", units: DISTANCE_UNITS },
  weight: { id: "weight", name: "Weight", baseUnitId: "kg", units: WEIGHT_UNITS },
  area: { id: "area", name: "Area", baseUnitId: "m2", units: AREA_UNITS },
  volume: { id: "volume", name: "Volume", baseUnitId: "l", units: VOLUME_UNITS },
  speed: { id: "speed", name: "Speed", baseUnitId: "mps", units: SPEED_UNITS },
  time: { id: "time", name: "Time", baseUnitId: "s", units: TIME_UNITS },
  data: { id: "data", name: "Data Size", baseUnitId: "byte", units: DATA_SIZE_DECIMAL_UNITS },
  pressure: { id: "pressure", name: "Pressure", baseUnitId: "pa", units: PRESSURE_UNITS },
  energy: { id: "energy", name: "Energy", baseUnitId: "j", units: ENERGY_UNITS },
};

/**
 * Converts a numeric value from one unit to another inside any registered UnitGroup.
 * Avoids precision drift by dividing/multiplying through the exact base factor and cleaning IEEE-754 rounding noise.
 */
export function convertLinearUnit(
  value: number,
  fromUnitId: string,
  toUnitId: string,
  units: UnitDefinition[]
): number {
  if (!Number.isFinite(value)) return NaN;

  const fromUnit = units.find((u) => u.id === fromUnitId);
  const toUnit = units.find((u) => u.id === toUnitId);

  if (!fromUnit || !toUnit) {
    throw new Error(`Unsupported unit conversion: ${fromUnitId} -> ${toUnitId}`);
  }

  if (fromUnit.id === toUnit.id) {
    return cleanFloat(value);
  }

  const inBase = value * fromUnit.toBaseFactor;
  const converted = inBase / toUnit.toBaseFactor;
  return cleanFloat(converted, 12);
}

/**
 * Returns conversions from one value into every unit in a group for multi-unit comparison grids.
 */
export function convertToAllUnits(
  value: number,
  fromUnitId: string,
  units: UnitDefinition[]
): Array<{ unit: UnitDefinition; value: number }> {
  return units.map((unit) => ({
    unit,
    value: convertLinearUnit(value, fromUnitId, unit.id, units),
  }));
}

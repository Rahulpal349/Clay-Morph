/**
 * Shared number and string formatting utilities.
 * Designed to avoid IEEE-754 floating-point artifacts (e.g. 0.30000000000000004)
 * and normalize -0 to 0 across all browser calculations.
 */

/**
 * Eliminates tiny IEEE-754 floating-point drift by rounding to a chosen number
 * of significant digits (default 12), which preserves accurate engineering math
 * while cleaning artifacts like `1.0000000000000002` or `0.30000000000000004`.
 */
export function cleanFloat(value: number, significantDigits = 12): number {
  if (!Number.isFinite(value)) return value;
  if (Math.abs(value) < 1e-15) return 0;

  const cleaned = Number(value.toPrecision(significantDigits));
  return Object.is(cleaned, -0) ? 0 : cleaned;
}

export interface FormatNumberOptions {
  maximumFractionDigits?: number;
  minimumFractionDigits?: number;
  useGrouping?: boolean;
  compactThreshold?: number;
}

/**
 * Formats numbers cleanly for display without trailing noise zeros.
 */
export function formatNumber(
  value: number,
  options: FormatNumberOptions = {}
): string {
  if (!Number.isFinite(value)) return "—";

  const normalized = cleanFloat(value);
  const {
    maximumFractionDigits = 6,
    minimumFractionDigits = 0,
    useGrouping = true,
  } = options;

  const abs = Math.abs(normalized);

  // Use scientific notation only for extreme magnitudes that would overflow cards
  if (abs > 0 && (abs >= 1e12 || abs < 1e-7)) {
    return normalized.toExponential(4).replace(/\.?0+e/, "e");
  }

  // For tiny decimals (e.g. 0.000024), expand precision up to 8 decimals so it doesn't show "0"
  const dynamicMaxDecimals =
    abs > 0 && abs < 0.001
      ? Math.max(maximumFractionDigits, 8)
      : maximumFractionDigits;

  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: dynamicMaxDecimals,
    minimumFractionDigits,
    useGrouping,
  }).format(normalized);
}

/**
 * Formats an integer count cleanly (e.g., total days, weeks, hours).
 */
export function formatInteger(value: number): string {
  if (!Number.isFinite(value)) return "0";
  const rounded = Math.round(value);
  return new Intl.NumberFormat("en-US").format(Object.is(rounded, -0) ? 0 : rounded);
}

/**
 * Pluralizes a unit label cleanly (e.g., "1 year", "2 years").
 */
export function pluralize(count: number, singular: string, plural?: string): string {
  const form = count === 1 ? singular : (plural ?? `${singular}s`);
  return `${formatInteger(count)} ${form}`;
}

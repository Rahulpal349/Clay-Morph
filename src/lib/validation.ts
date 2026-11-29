/**
 * Shared input validation utilities returning friendly inline error messages.
 * Calculators never throw or crash on empty, partial, or invalid user inputs.
 */

export interface ValidationResult<T = number> {
  valid: boolean;
  value?: T;
  error?: string;
}

export interface NumberValidationOptions {
  label?: string;
  required?: boolean;
  min?: number;
  max?: number;
  allowZero?: boolean;
  allowNegative?: boolean;
  integerOnly?: boolean;
}

/**
 * Validates and parses numeric text inputs safely.
 */
export function validateNumberInput(
  raw: string,
  options: NumberValidationOptions = {}
): ValidationResult<number> {
  const {
    label = "Value",
    required = true,
    min,
    max,
    allowZero = true,
    allowNegative = true,
    integerOnly = false,
  } = options;

  const trimmed = raw.trim().replace(/,/g, "");

  if (trimmed === "") {
    if (!required) {
      return { valid: true, value: undefined };
    }
    return { valid: false, error: `Please enter a ${label.toLowerCase()}.` };
  }

  // Handle incomplete typing gracefully without throwing
  if (trimmed === "-" || trimmed === "." || trimmed === "-.") {
    return { valid: false, error: `Enter a complete number for ${label.toLowerCase()}.` };
  }

  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) {
    return { valid: false, error: `${label} must be a valid number.` };
  }

  if (!allowNegative && parsed < 0) {
    return { valid: false, error: `${label} cannot be negative.` };
  }

  if (!allowZero && parsed === 0) {
    return { valid: false, error: `${label} must be greater than zero.` };
  }

  if (integerOnly && !Number.isInteger(parsed)) {
    return { valid: false, error: `${label} must be a whole number.` };
  }

  if (min !== undefined && parsed < min) {
    return { valid: false, error: `${label} must be at least ${min}.` };
  }

  if (max !== undefined && parsed > max) {
    return { valid: false, error: `${label} must be ${max} or less.` };
  }

  return { valid: true, value: parsed };
}

/**
 * Suppresses inline error banners while an input is still empty on initial load,
 * showing red validation messages only when the user enters invalid content.
 */
export function getVisibleError(raw: string, error?: string): string | undefined {
  return raw.trim() === "" ? undefined : error;
}

/**
 * Parses an ISO date string (`YYYY-MM-DD`) into a UTC midnight Date without timezone shift bugs.
 */
export function parseIsoDateStrict(isoDate: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (month < 1 || month > 12 || day < 1 || day > 31) return null;

  const utc = new Date(Date.UTC(year, month - 1, day));
  if (
    utc.getUTCFullYear() !== year ||
    utc.getUTCMonth() !== month - 1 ||
    utc.getUTCDate() !== day
  ) {
    return null;
  }

  return utc;
}

/**
 * Formats a Date in UTC as `YYYY-MM-DD`.
 */
export function formatUtcDateIso(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/**
 * Returns today's local calendar date as `YYYY-MM-DD`.
 */
export function getTodayLocalIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

import { cleanFloat } from "@/lib/format";

export interface CurrencyMeta {
  code: string;
  name: string;
  symbol: string;
}

export const CURRENCIES: CurrencyMeta[] = [
  { code: "USD", name: "US Dollar", symbol: "$" },
  { code: "EUR", name: "Euro", symbol: "€" },
  { code: "GBP", name: "British Pound", symbol: "£" },
  { code: "INR", name: "Indian Rupee", symbol: "₹" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥" },
  { code: "CAD", name: "Canadian Dollar", symbol: "C$" },
  { code: "AUD", name: "Australian Dollar", symbol: "A$" },
  { code: "CHF", name: "Swiss Franc", symbol: "CHF" },
  { code: "CNY", name: "Chinese Yuan", symbol: "¥" },
  { code: "SGD", name: "Singapore Dollar", symbol: "S$" },
  { code: "AED", name: "UAE Dirham", symbol: "AED" },
  { code: "SAR", name: "Saudi Riyal", symbol: "SAR" },
  { code: "HKD", name: "Hong Kong Dollar", symbol: "HK$" },
  { code: "NZD", name: "New Zealand Dollar", symbol: "NZ$" },
  { code: "KRW", name: "South Korean Won", symbol: "₩" },
  { code: "SEK", name: "Swedish Krona", symbol: "kr" },
  { code: "NOK", name: "Norwegian Krone", symbol: "kr" },
  { code: "DKK", name: "Danish Krone", symbol: "kr" },
  { code: "MXN", name: "Mexican Peso", symbol: "MX$" },
  { code: "BRL", name: "Brazilian Real", symbol: "R$" },
  { code: "ZAR", name: "South African Rand", symbol: "R" },
  { code: "TRY", name: "Turkish Lira", symbol: "₺" },
  { code: "PLN", name: "Polish Zloty", symbol: "zł" },
  { code: "THB", name: "Thai Baht", symbol: "฿" },
  { code: "IDR", name: "Indonesian Rupiah", symbol: "Rp" },
  { code: "MYR", name: "Malaysian Ringgit", symbol: "RM" },
  { code: "PHP", name: "Philippine Peso", symbol: "₱" },
  { code: "TWD", name: "Taiwan New Dollar", symbol: "NT$" },
  { code: "ILS", name: "Israeli Shekel", symbol: "₪" },
  { code: "EGP", name: "Egyptian Pound", symbol: "E£" },
  { code: "PKR", name: "Pakistani Rupee", symbol: "₨" },
  { code: "BDT", name: "Bangladeshi Taka", symbol: "৳" },
  { code: "NGN", name: "Nigerian Naira", symbol: "₦" },
  { code: "KES", name: "Kenyan Shilling", symbol: "KSh" },
];

/**
 * Bundled USD-based fallback rates used when offline or API calls are blocked.
 */
export const FALLBACK_USD_RATES: Record<string, number> = {
  USD: 1,
  EUR: 0.924,
  GBP: 0.788,
  INR: 84.4,
  JPY: 151.8,
  CAD: 1.398,
  AUD: 1.536,
  CHF: 0.882,
  CNY: 7.24,
  SGD: 1.342,
  AED: 3.6725,
  SAR: 3.75,
  HKD: 7.78,
  NZD: 1.69,
  KRW: 1395,
  SEK: 10.92,
  NOK: 11.05,
  DKK: 6.89,
  MXN: 20.35,
  BRL: 5.81,
  ZAR: 18.08,
  TRY: 34.6,
  PLN: 4.06,
  THB: 34.4,
  IDR: 15880,
  MYR: 4.46,
  PHP: 58.7,
  TWD: 32.5,
  ILS: 3.71,
  EGP: 49.5,
  PKR: 277.8,
  BDT: 119.5,
  NGN: 1650,
  KES: 129.2,
};

export interface ExchangeRatesSnapshot {
  rates: Record<string, number>;
  source: "live" | "cached" | "offline-fallback";
  updatedAt: string;
}

const CACHE_KEY = "claytools:currency-rates-v1";
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;

export function convertCurrencyAmount(
  amount: number,
  fromCode: string,
  toCode: string,
  usdRates: Record<string, number>
): { ok: true; converted: number; rate: number } | { ok: false; error: string } {
  if (!Number.isFinite(amount) || amount < 0) {
    return { ok: false, error: "Amount cannot be negative." };
  }

  const fromRate = usdRates[fromCode.toUpperCase()];
  const toRate = usdRates[toCode.toUpperCase()];
  if (!fromRate || !toRate) {
    return { ok: false, error: "Selected currency rate unavailable." };
  }

  const rate = cleanFloat(toRate / fromRate, 8);
  const converted = cleanFloat((amount / fromRate) * toRate, 6);
  return { ok: true, converted, rate };
}

export async function fetchExchangeRates(): Promise<ExchangeRatesSnapshot> {
  if (typeof window !== "undefined") {
    try {
      const rawCache = window.localStorage.getItem(CACHE_KEY);
      if (rawCache) {
        const parsed = JSON.parse(rawCache) as {
          rates: Record<string, number>;
          timestamp: number;
          updatedAt: string;
        };
        if (
          parsed.rates &&
          Date.now() - parsed.timestamp < CACHE_TTL_MS
        ) {
          return {
            rates: { ...FALLBACK_USD_RATES, ...parsed.rates },
            source: "cached",
            updatedAt: parsed.updatedAt,
          };
        }
      }
    } catch {
      // Ignore storage read failures
    }
  }

  // Primary free CDN feed (150+ currencies, no API key required)
  try {
    const res = await fetch(
      "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json",
      { signal: AbortSignal.timeout(5000) }
    );
    if (res.ok) {
      const data = (await res.json()) as {
        date?: string;
        usd?: Record<string, number>;
      };
      if (data.usd) {
        const normalized: Record<string, number> = { ...FALLBACK_USD_RATES };
        for (const [k, v] of Object.entries(data.usd)) {
          if (typeof v === "number" && v > 0) {
            normalized[k.toUpperCase()] = v;
          }
        }
        const updatedAt = data.date || new Date().toISOString().slice(0, 10);
        try {
          window.localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              rates: normalized,
              timestamp: Date.now(),
              updatedAt,
            })
          );
        } catch {
          // Ignore
        }
        return { rates: normalized, source: "live", updatedAt };
      }
    }
  } catch {
    // Fall through to secondary feed
  }

  // Secondary free keyless API fallback
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD", {
      signal: AbortSignal.timeout(5000),
    });
    if (res.ok) {
      const data = (await res.json()) as {
        rates?: Record<string, number>;
        time_last_update_utc?: string;
      };
      if (data.rates) {
        const normalized = { ...FALLBACK_USD_RATES, ...data.rates };
        const updatedAt = new Date().toISOString().slice(0, 10);
        try {
          window.localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              rates: normalized,
              timestamp: Date.now(),
              updatedAt,
            })
          );
        } catch {
          // Ignore
        }
        return { rates: normalized, source: "live", updatedAt };
      }
    }
  } catch {
    // Use offline bundled rates gracefully
  }

  return {
    rates: FALLBACK_USD_RATES,
    source: "offline-fallback",
    updatedAt: "Bundled offline snapshot",
  };
}

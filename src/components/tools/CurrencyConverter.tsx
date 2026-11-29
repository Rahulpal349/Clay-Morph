"use client";

import { useEffect, useMemo, useState } from "react";
import { ArrowLeftRight, Coins, RefreshCw } from "lucide-react";
import {
  CURRENCIES,
  ExchangeRatesSnapshot,
  FALLBACK_USD_RATES,
  convertCurrencyAmount,
  fetchExchangeRates,
} from "@/lib/calculators/currency";
import { formatNumber } from "@/lib/format";
import { getVisibleError, validateNumberInput } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { UnitSelect } from "@/components/ui/UnitSelect";

export default function CurrencyConverter() {
  const [amount, setAmount] = useState("");
  const [fromCode, setFromCode] = useState("USD");
  const [toCode, setToCode] = useState("EUR");
  const [snapshot, setSnapshot] = useState<ExchangeRatesSnapshot>({
    rates: FALLBACK_USD_RATES,
    source: "offline-fallback",
    updatedAt: "Loading rates…",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    fetchExchangeRates().then((snap) => {
      if (active) setSnapshot(snap);
    });
    return () => {
      active = false;
    };
  }, []);

  const refreshRates = async () => {
    setLoading(true);
    const next = await fetchExchangeRates();
    setSnapshot(next);
    setLoading(false);
  };

  const options = useMemo(() => {
    const knownCodes = new Set(CURRENCIES.map((c) => c.code));
    const extras = Object.keys(snapshot.rates)
      .filter((code) => !knownCodes.has(code) && /^[A-Z]{3}$/.test(code))
      .sort()
      .map((code) => ({ value: code, label: code }));

    return [
      ...CURRENCIES.map((c) => ({
        value: c.code,
        label: `${c.code} — ${c.name}`,
      })),
      ...extras,
    ];
  }, [snapshot.rates]);

  const parsed = validateNumberInput(amount, {
    label: "Amount",
    allowNegative: false,
  });

  const calculation = useMemo(() => {
    if (!parsed.valid || parsed.value === undefined) {
      return { ok: false as const, error: parsed.error ?? "" };
    }
    return convertCurrencyAmount(parsed.value, fromCode, toCode, snapshot.rates);
  }, [parsed, fromCode, toCode, snapshot.rates]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Currency
          </h2>
          <button
            type="button"
            onClick={refreshRates}
            disabled={loading}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#ECE8FF] px-3 py-1 text-[11px] font-extrabold text-[#6246EA] hover:bg-[#E1DBFF] dark:bg-[#2E2759] dark:text-[#C4B5FD]"
          >
            <RefreshCw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
            <span>Refresh</span>
          </button>
        </div>

        <InputField
          label="Amount"
          type="text"
          inputMode="decimal"
          value={amount}
          placeholder="e.g. 100"
          onChange={(e) => setAmount(e.target.value)}
          leftIcon={<Coins className="h-4 w-4" aria-hidden="true" />}
          unitBadge={fromCode}
          error={getVisibleError(amount, !parsed.valid ? parsed.error : undefined)}
        />

        <UnitSelect
          label="From Currency"
          value={fromCode}
          options={options}
          onChange={(e) => setFromCode(e.target.value)}
        />

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              setFromCode(toCode);
              setToCode(fromCode);
            }}
            aria-label="Swap currencies"
            className="clay-circle-btn flex h-10 w-10 cursor-pointer items-center justify-center text-[#7C5CFC]"
          >
            <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <UnitSelect
          label="To Currency"
          value={toCode}
          options={options}
          onChange={(e) => setToCode(e.target.value)}
        />
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Converted Amount"
          hasError={!calculation.ok}
          emptyMessage={
            amount.trim() === ""
              ? "Enter an amount to convert between currencies."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={
            calculation.ok
              ? `${amount} ${fromCode} = ${formatNumber(calculation.converted, { maximumFractionDigits: 4 })} ${toCode}`
              : ""
          }
          onReset={() => {
            setAmount("");
            setFromCode("USD");
            setToCode("EUR");
          }}
          badge={
            <span
              className={`rounded-full px-3 py-1 text-xs font-extrabold ${
                snapshot.source === "offline-fallback"
                  ? "bg-[#FFF5D6] text-[#B45309] dark:bg-[#45381B] dark:text-[#FDE047]"
                  : "bg-[#E4F8EC] text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]"
              }`}
            >
              {snapshot.source === "live"
                ? `Live (${snapshot.updatedAt})`
                : snapshot.source === "cached"
                  ? `Cached (${snapshot.updatedAt})`
                  : "Offline Fallback Rates"}
            </span>
          }
          primaryDisplay={
            calculation.ok ? (
              <div className="flex flex-wrap items-baseline gap-2.5">
                <AnimatedNumber
                  value={calculation.converted}
                  formatter={(v) => formatNumber(v, { minimumFractionDigits: 2, maximumFractionDigits: 4 })}
                />
                <span className="text-xl font-extrabold text-[#6246EA] dark:text-[#C4B5FD]">
                  {toCode}
                </span>
              </div>
            ) : (
              "—"
            )
          }
          subtitle={
            calculation.ok && (
              <span>
                1 {fromCode} ={" "}
                <strong>{formatNumber(calculation.rate, { maximumFractionDigits: 6 })}</strong>{" "}
                {toCode}
              </span>
            )
          }
        >
          {calculation.ok && parsed.value !== undefined && (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {["USD", "EUR", "GBP", "INR", "JPY", "CAD"]
                .filter((code) => code !== fromCode)
                .slice(0, 6)
                .map((code) => {
                  const row = convertCurrencyAmount(
                    parsed.value!,
                    fromCode,
                    code,
                    snapshot.rates
                  );
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setToCode(code)}
                      className={`cursor-pointer rounded-2xl p-3 text-left transition-all ${
                        code === toCode
                          ? "bg-[#ECE8FF] ring-2 ring-[#7C5CFC]/45 dark:bg-[#2E2759]"
                          : "bg-[#F8F6FF] hover:bg-[#F0ECFF] dark:bg-[#1B1735]"
                      }`}
                    >
                      <span className="text-[11px] font-extrabold text-[#746E94] dark:text-[#A9A2CC]">
                        {code}
                      </span>
                      <p className="mt-1 truncate text-sm font-black text-[#1E1B3A] tabular-nums dark:text-white">
                        {row.ok
                          ? formatNumber(row.converted, { maximumFractionDigits: 2 })
                          : "—"}
                      </p>
                    </button>
                  );
                })}
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}

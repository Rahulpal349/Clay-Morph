"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { Calendar, ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const MONTHS_FULL = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function toIsoDate(year: number, monthIndex: number, day: number): string {
  return `${String(year).padStart(4, "0")}-${pad2(monthIndex + 1)}-${pad2(day)}`;
}

function parseIsoDate(iso: string): { year: number; month: number; day: number } | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) return null;
  const year = Number(m[1]);
  const month = Number(m[2]) - 1;
  const day = Number(m[3]);
  if (month < 0 || month > 11 || day < 1 || day > 31) return null;
  const check = new Date(Date.UTC(year, month, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month ||
    check.getUTCDate() !== day
  ) {
    return null;
  }
  return { year, month, day };
}

function getTodayIso(): string {
  const d = new Date();
  return toIsoDate(d.getFullYear(), d.getMonth(), d.getDate());
}

export interface ClayDatePickerProps {
  label: string;
  value: string;
  onChange: (isoDate: string) => void;
  min?: string;
  max?: string;
  hint?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  placeholder?: string;
  id?: string;
}

export function ClayDatePicker({
  label,
  value,
  onChange,
  min,
  max,
  hint,
  error,
  leftIcon,
  placeholder = "YYYY-MM-DD",
  id,
}: ClayDatePickerProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const containerRef = useRef<HTMLDivElement>(null);

  const todayIso = useMemo(() => getTodayIso(), []);
  const parsedValue = useMemo(() => parseIsoDate(value), [value]);

  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"days" | "monthYear">("days");
  const [editingText, setEditingText] = useState<string | null>(null);

  const todayParsed = useMemo(
    () => parseIsoDate(todayIso) ?? { year: 2026, month: 0, day: 1 },
    [todayIso]
  );

  const [viewYear, setViewYear] = useState(todayParsed.year);
  const [viewMonth, setViewMonth] = useState(todayParsed.month);

  // Close popover on Escape or outside pointer click
  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const syncViewToValueOrToday = () => {
    const target = parsedValue ?? todayParsed;
    setViewYear(target.year);
    setViewMonth(target.month);
    setMode("days");
  };

  const togglePopover = () => {
    if (!open) {
      syncViewToValueOrToday();
      setOpen(true);
    } else {
      setOpen(false);
    }
  };

  const isDateDisabled = (iso: string): boolean => {
    if (min && iso < min) return true;
    if (max && iso > max) return true;
    return false;
  };

  const handleSelectIso = (iso: string) => {
    if (isDateDisabled(iso)) return;
    setEditingText(null);
    onChange(iso);
    setOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.value;
    setEditingText(next);
    if (next.trim() === "") {
      onChange("");
      return;
    }
    const parsed = parseIsoDate(next);
    if (parsed) {
      const normalized = toIsoDate(parsed.year, parsed.month, parsed.day);
      onChange(normalized);
      setViewYear(parsed.year);
      setViewMonth(parsed.month);
    }
  };

  const handleInputBlur = () => {
    if (editingText === null) return;
    const trimmed = editingText.trim();
    if (trimmed === "") {
      setEditingText(null);
      onChange("");
      return;
    }
    const parsed = parseIsoDate(trimmed);
    if (parsed) {
      onChange(toIsoDate(parsed.year, parsed.month, parsed.day));
    }
    setEditingText(null);
  };

  // Build calendar cells for viewYear / viewMonth
  const calendarCells = useMemo(() => {
    const firstWeekday = new Date(Date.UTC(viewYear, viewMonth, 1)).getUTCDay();
    const daysInMonth = new Date(
      Date.UTC(viewYear, viewMonth + 1, 0)
    ).getUTCDate();
    const daysInPrevMonth = new Date(
      Date.UTC(viewYear, viewMonth, 0)
    ).getUTCDate();

    const cells: Array<{
      iso: string;
      day: number;
      inCurrentMonth: boolean;
    }> = [];

    // Leading days from previous month
    const prevMonthYear = viewMonth === 0 ? viewYear - 1 : viewYear;
    const prevMonthIndex = viewMonth === 0 ? 11 : viewMonth - 1;
    for (let i = firstWeekday - 1; i >= 0; i--) {
      const day = daysInPrevMonth - i;
      cells.push({
        iso: toIsoDate(prevMonthYear, prevMonthIndex, day),
        day,
        inCurrentMonth: false,
      });
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
      cells.push({
        iso: toIsoDate(viewYear, viewMonth, day),
        day,
        inCurrentMonth: true,
      });
    }

    // Trailing days to complete 6 rows (42 cells) cleanly
    const nextMonthYear = viewMonth === 11 ? viewYear + 1 : viewYear;
    const nextMonthIndex = viewMonth === 11 ? 0 : viewMonth + 1;
    let nextDay = 1;
    while (cells.length < 42) {
      cells.push({
        iso: toIsoDate(nextMonthYear, nextMonthIndex, nextDay),
        day: nextDay,
        inCurrentMonth: false,
      });
      nextDay++;
    }

    return cells;
  }, [viewYear, viewMonth]);

  // 12-year block centered around aligned start year
  const decadeStart = Math.floor(viewYear / 12) * 12;
  const yearChoices = Array.from({ length: 12 }, (_, idx) => decadeStart + idx);

  const shiftMonth = (delta: number) => {
    const d = new Date(Date.UTC(viewYear, viewMonth + delta, 1));
    setViewYear(d.getUTCFullYear());
    setViewMonth(d.getUTCMonth());
  };

  return (
    <div ref={containerRef} className="relative flex min-w-0 flex-col gap-1.5">
      {label && (
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor={inputId}
            className="truncate text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]"
          >
            {label}
          </label>
          {hint && (
            <span
              id={hintId}
              className="shrink-0 text-xs font-semibold text-[#615B80] dark:text-[#B4AED6]"
            >
              {hint}
            </span>
          )}
        </div>
      )}

      <div
        className={`clay-input flex min-w-0 items-center gap-2 px-3 py-2 ${
          error
            ? "!border-[#F43F5E] focus-within:!shadow-[0_0_0_4px_rgba(244,63,94,0.16)]"
            : ""
        }`}
      >
        <span className="shrink-0 text-[#615B80] dark:text-[#A09AC7]">
          {leftIcon ?? <Calendar className="h-4 w-4" aria-hidden="true" />}
        </span>

        <input
          id={inputId}
          type="text"
          inputMode="numeric"
          maxLength={10}
          value={editingText ?? value}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" && !open) {
              e.preventDefault();
              syncViewToValueOrToday();
              setOpen(true);
            }
          }}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className="min-w-0 flex-1 bg-transparent text-base font-bold text-[#1E1B3A] placeholder:font-semibold placeholder:text-[#767196] focus:outline-none dark:text-white dark:placeholder:text-[#948EC0]"
        />

        <button
          type="button"
          onClick={togglePopover}
          aria-label={`Open calendar for ${label}`}
          aria-expanded={open}
          className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] ${
            open
              ? "bg-gradient-to-br from-[#8B6DFF] to-[#6341EC] text-white shadow-[0_6px_14px_-4px_rgba(124,92,252,0.55)]"
              : "bg-[#F0ECFF] text-[#593CE0] hover:bg-[#E5DEFF] dark:bg-[#2E2759] dark:text-[#C4B5FD] dark:hover:bg-[#3A3170]"
          }`}
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="text-xs font-bold text-[#BE123C] dark:text-[#FDA4AF]"
        >
          {error}
        </p>
      )}

      {open && (
        <div
          role="dialog"
          aria-label={`${label} calendar picker`}
          className="clay-card animate-clay-reveal absolute top-full left-0 z-50 mt-2 w-[min(316px,calc(100vw-3rem))] border border-[#7C5CFC]/18 p-4 shadow-[0_24px_48px_-14px_rgba(68,55,135,0.28)] dark:border-[#A78BFA]/25 dark:shadow-[0_24px_48px_-12px_rgba(5,4,15,0.8)]"
        >
          {/* Popover Header */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() =>
                mode === "days"
                  ? shiftMonth(-1)
                  : setViewYear((y) => Math.max(1000, y - 12))
              }
              aria-label={mode === "days" ? "Previous month" : "Previous years"}
              className="clay-circle-btn flex h-8 w-8 cursor-pointer items-center justify-center text-[#4F4A6D] hover:text-[#593CE0] dark:text-[#C5BFE3] dark:hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() =>
                setMode((m) => (m === "days" ? "monthYear" : "days"))
              }
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#EFEAFF] px-3.5 py-1.5 text-sm font-black text-[#5537DF] transition-all hover:bg-[#E4DCFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] dark:bg-[#2E2759] dark:text-[#D5CBFF] dark:hover:bg-[#3B3270]"
            >
              <span>
                {mode === "days"
                  ? `${MONTHS_FULL[viewMonth]} ${viewYear}`
                  : `${decadeStart} – ${decadeStart + 11}`}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  mode === "monthYear" ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() =>
                mode === "days"
                  ? shiftMonth(1)
                  : setViewYear((y) => Math.min(9999, y + 12))
              }
              aria-label={mode === "days" ? "Next month" : "Next years"}
              className="clay-circle-btn flex h-8 w-8 cursor-pointer items-center justify-center text-[#4F4A6D] hover:text-[#593CE0] dark:text-[#C5BFE3] dark:hover:text-white"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {mode === "days" ? (
            <>
              {/* Weekday Strip */}
              <div className="mt-3 grid grid-cols-7 gap-1 text-center">
                {WEEKDAYS.map((wd) => (
                  <span
                    key={wd}
                    className="py-1 text-[11px] font-extrabold text-[#615B80] dark:text-[#B4AED6]"
                  >
                    {wd}
                  </span>
                ))}
              </div>

              {/* Calendar Day Pills */}
              <div className="mt-1 grid grid-cols-7 gap-1">
                {calendarCells.map((cell) => {
                  const selected = cell.iso === value;
                  const isToday = cell.iso === todayIso;
                  const disabled = isDateDisabled(cell.iso);

                  return (
                    <button
                      key={cell.iso}
                      type="button"
                      disabled={disabled}
                      onClick={() => handleSelectIso(cell.iso)}
                      aria-label={cell.iso}
                      aria-pressed={selected}
                      className={`flex h-9 w-full items-center justify-center rounded-xl text-xs font-extrabold transition-all focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#7C5CFC] ${
                        disabled
                          ? "cursor-not-allowed opacity-30"
                          : "cursor-pointer"
                      } ${
                        selected
                          ? "bg-gradient-to-br from-[#8B6DFF] to-[#6341EC] text-white shadow-[0_6px_14px_-4px_rgba(124,92,252,0.55)]"
                          : isToday
                            ? "bg-[#EFEAFF] text-[#5537DF] ring-1 ring-[#7C5CFC]/40 hover:bg-[#E4DCFF] dark:bg-[#2E2759] dark:text-[#D5CBFF]"
                            : cell.inCurrentMonth
                              ? "text-[#1E1B3A] hover:bg-[#F3F0FF] dark:text-white dark:hover:bg-[#2A244D]"
                              : "text-[#7A7596] hover:bg-[#F7F5FF] dark:text-[#8E88B5] dark:hover:bg-[#231E42]"
                      }`}
                    >
                      {cell.day}
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            /* Soft Claymorphic Year & Month Grid */
            <div className="mt-3 space-y-3">
              <div>
                <p className="mb-1.5 text-[11px] font-extrabold tracking-wider text-[#615B80] uppercase dark:text-[#B4AED6]">
                  Year
                </p>
                <div className="grid grid-cols-4 gap-1.5">
                  {yearChoices.map((yr) => {
                    const active = yr === viewYear;
                    return (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => setViewYear(yr)}
                        className={`cursor-pointer rounded-xl py-1.5 text-xs font-extrabold transition-all ${
                          active
                            ? "bg-gradient-to-br from-[#8B6DFF] to-[#6341EC] text-white shadow-[0_6px_14px_-4px_rgba(124,92,252,0.5)]"
                            : "bg-[#F6F4FF] text-[#4F4A6D] hover:bg-[#ECE7FF] dark:bg-[#1B1735] dark:text-[#C5BFE3] dark:hover:bg-[#2A244D]"
                        }`}
                      >
                        {yr}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-1.5 text-[11px] font-extrabold tracking-wider text-[#615B80] uppercase dark:text-[#B4AED6]">
                  Month
                </p>
                <div className="grid grid-cols-4 gap-1.5">
                  {MONTHS_SHORT.map((mon, idx) => {
                    const active = idx === viewMonth;
                    return (
                      <button
                        key={mon}
                        type="button"
                        onClick={() => {
                          setViewMonth(idx);
                          setMode("days");
                        }}
                        className={`cursor-pointer rounded-xl py-2 text-xs font-extrabold transition-all ${
                          active
                            ? "bg-gradient-to-br from-[#8B6DFF] to-[#6341EC] text-white shadow-[0_6px_14px_-4px_rgba(124,92,252,0.5)]"
                            : "bg-[#F6F4FF] text-[#4F4A6D] hover:bg-[#ECE7FF] dark:bg-[#1B1735] dark:text-[#C5BFE3] dark:hover:bg-[#2A244D]"
                        }`}
                      >
                        {mon}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Footer Quick Actions */}
          <div className="mt-3 flex items-center justify-between border-t border-[#7C5CFC]/10 pt-3 dark:border-[#A78BFA]/15">
            <button
              type="button"
              onClick={() => {
                setEditingText(null);
                onChange("");
                setOpen(false);
              }}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold text-[#5E597B] transition-colors hover:bg-[#F3F0FF] hover:text-[#1E1B3A] dark:text-[#B4AED6] dark:hover:bg-[#2A244D] dark:hover:text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>

            <button
              type="button"
              disabled={isDateDisabled(todayIso)}
              onClick={() => handleSelectIso(todayIso)}
              className="cursor-pointer rounded-full bg-[#EFEAFF] px-3.5 py-1 text-xs font-extrabold text-[#5537DF] transition-colors hover:bg-[#E4DCFF] disabled:cursor-not-allowed disabled:opacity-45 dark:bg-[#2E2759] dark:text-[#D5CBFF] dark:hover:bg-[#3B3270]"
            >
              Today
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

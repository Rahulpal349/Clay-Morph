"use client";

import React, { useId } from "react";
import { ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
  sublabel?: string;
}

interface UnitSelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  label: string;
  options: SelectOption[];
  hint?: string;
}

export function UnitSelect({
  label,
  options,
  hint,
  id,
  className = "",
  ...props
}: UnitSelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={selectId}
          className="truncate text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]"
        >
          {label}
        </label>
        {hint && (
          <span className="shrink-0 text-xs font-semibold text-[#615B80] dark:text-[#B4AED6]">
            {hint}
          </span>
        )}
      </div>

      <div className="clay-input relative flex min-h-[46px] min-w-0 items-center">
        <select
          id={selectId}
          className={`w-full min-w-0 cursor-pointer appearance-none truncate bg-transparent py-2.5 pr-9 pl-3 text-base font-bold text-[#1E1B3A] focus:outline-none dark:text-white ${className}`}
          {...props}
        >
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              className="bg-white text-[#1E1B3A] dark:bg-[#211E3A] dark:text-white"
            >
              {opt.sublabel ? `${opt.label} (${opt.sublabel})` : opt.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3 h-4 w-4 text-[#7C5CFC]"
        />
      </div>
    </div>
  );
}

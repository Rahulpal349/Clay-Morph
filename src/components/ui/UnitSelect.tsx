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
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={selectId}
          className="text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]"
        >
          {label}
        </label>
        {hint && (
          <span className="text-xs font-semibold text-[#847FA1] dark:text-[#9D97C4]">
            {hint}
          </span>
        )}
      </div>

      <div className="clay-input relative flex items-center">
        <select
          id={selectId}
          className={`w-full cursor-pointer appearance-none bg-transparent py-2.5 pr-10 pl-3.5 text-base font-bold text-[#1E1B3A] focus:outline-none dark:text-white ${className}`}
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
          className="pointer-events-none absolute right-3.5 h-4 w-4 text-[#7C5CFC]"
        />
      </div>
    </div>
  );
}

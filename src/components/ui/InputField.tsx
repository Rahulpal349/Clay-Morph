"use client";

import React, { useId } from "react";

interface InputFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  hint?: string;
  error?: string;
  unitBadge?: string;
  leftIcon?: React.ReactNode;
  htmlSize?: number;
}

export function InputField({
  label,
  hint,
  error,
  unitBadge,
  leftIcon,
  htmlSize = 1,
  id,
  className = "",
  ...props
}: InputFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="flex min-w-0 flex-col gap-1.5">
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
        className={`clay-input flex min-h-[46px] min-w-0 items-center gap-1.5 px-3 py-2.5 ${
          error
            ? "!border-[#F43F5E] focus-within:!shadow-[0_0_0_4px_rgba(244,63,94,0.16)]"
            : ""
        }`}
      >
        {leftIcon && (
          <span className="shrink-0 text-[#615B80] dark:text-[#A09AC7]">
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          size={htmlSize}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className={`min-w-0 flex-1 bg-transparent text-base font-bold text-[#1E1B3A] placeholder:font-semibold placeholder:text-[#767196] focus:outline-none dark:text-white dark:placeholder:text-[#948EC0] ${className}`}
          {...props}
        />
        {unitBadge && (
          <span className="shrink-0 rounded-lg bg-[#ECE8FF] px-2 py-0.5 text-[11px] font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
            {unitBadge}
          </span>
        )}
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
    </div>
  );
}

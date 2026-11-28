"use client";

import React, { useId } from "react";

interface InputFieldProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  hint?: string;
  error?: string;
  unitBadge?: string;
  leftIcon?: React.ReactNode;
}

export function InputField({
  label,
  hint,
  error,
  unitBadge,
  leftIcon,
  id,
  className = "",
  ...props
}: InputFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <label
          htmlFor={inputId}
          className="text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]"
        >
          {label}
        </label>
        {hint && (
          <span
            id={hintId}
            className="text-xs font-semibold text-[#847FA1] dark:text-[#9D97C4]"
          >
            {hint}
          </span>
        )}
      </div>

      <div
        className={`clay-input flex items-center gap-2 px-3.5 py-2.5 ${
          error
            ? "!border-[#F43F5E] focus-within:!shadow-[0_0_0_4px_rgba(244,63,94,0.16)]"
            : ""
        }`}
      >
        {leftIcon && (
          <span className="shrink-0 text-[#8680A6] dark:text-[#A09AC7]">
            {leftIcon}
          </span>
        )}
        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? errorId : hint ? hintId : undefined
          }
          className={`w-full bg-transparent text-base font-bold text-[#1E1B3A] placeholder:font-semibold placeholder:text-[#A5A0BE] focus:outline-none dark:text-white dark:placeholder:text-[#6E6893] ${className}`}
          {...props}
        />
        {unitBadge && (
          <span className="shrink-0 rounded-xl bg-[#ECE8FF] px-2.5 py-1 text-xs font-extrabold text-[#6246EA] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
            {unitBadge}
          </span>
        )}
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="text-xs font-bold text-[#E11D48] dark:text-[#FDA4AF]"
        >
          {error}
        </p>
      )}
    </div>
  );
}

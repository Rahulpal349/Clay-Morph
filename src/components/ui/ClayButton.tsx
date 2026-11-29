import React from "react";
import { ArrowRight } from "lucide-react";

interface ClayButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "soft" | "danger";
  size?: "sm" | "md" | "lg";
  withArrow?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<ClayButtonProps["size"]>, string> = {
  sm: "min-h-10 px-4 py-2 text-xs gap-2",
  md: "min-h-11 px-5 py-2.5 text-sm gap-2.5",
  lg: "min-h-[52px] px-6 py-3 text-base gap-3",
};

export function ClayButton({
  variant = "primary",
  size = "md",
  withArrow = false,
  className = "",
  children,
  type = "button",
  ...props
}: ClayButtonProps) {
  const variantClasses =
    variant === "primary"
      ? "clay-cta font-extrabold"
      : variant === "secondary"
        ? "rounded-full bg-[#ECE8FF] text-[#5B3DF0] hover:bg-[#E2DCFF] active:scale-[0.97] font-bold shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] dark:bg-[#2E2759] dark:text-[#C4B5FD] dark:hover:bg-[#372F6A]"
        : variant === "danger"
          ? "rounded-full bg-[#FFE8F0] text-[#BE185D] hover:bg-[#FFD8E6] active:scale-[0.97] font-bold dark:bg-[#462134] dark:text-[#F9A8D4]"
          : "rounded-full bg-white/90 text-[#4F4A6D] border border-[#7C5CFC]/15 hover:bg-white active:scale-[0.97] font-bold shadow-[0_6px_16px_-6px_rgba(74,58,160,0.14)] dark:bg-[#272347] dark:text-[#D5D0F0] dark:border-[#A78BFA]/20";

  return (
    <button
      type={type}
      className={`inline-flex cursor-pointer items-center justify-center transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] disabled:cursor-not-allowed disabled:opacity-55 ${SIZE_CLASSES[size]} ${variantClasses} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {withArrow && (
        <span
          aria-hidden="true"
          className={`flex items-center justify-center rounded-full ${
            size === "sm" ? "h-5 w-5" : "h-7 w-7"
          } ${
            variant === "primary"
              ? "bg-white text-[#6D4AF6]"
              : "bg-[#7C5CFC] text-white"
          }`}
        >
          <ArrowRight className={size === "sm" ? "h-3 w-3" : "h-4 w-4"} />
        </span>
      )}
    </button>
  );
}

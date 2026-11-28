import React from "react";

interface ClayCardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

const PADDING_CLASSES: Record<NonNullable<ClayCardProps["padding"]>, string> = {
  none: "",
  sm: "p-4",
  md: "p-5 sm:p-6",
  lg: "p-6 sm:p-8",
};

export function ClayCard({
  interactive = false,
  padding = "md",
  className = "",
  children,
  ...props
}: ClayCardProps) {
  return (
    <div
      className={`clay-card ${interactive ? "clay-card-interactive" : ""} ${PADDING_CLASSES[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  disabled?: boolean;
  className?: string;
}

export function CopyButton({
  text,
  label = "Copy Result",
  copiedLabel = "Copied!",
  disabled = false,
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text || disabled) return;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      disabled={disabled || !text}
      aria-live="polite"
      className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-full px-4 text-xs font-extrabold transition-all active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] disabled:cursor-not-allowed disabled:opacity-50 ${
        copied
          ? "bg-[#DCFCE7] text-[#15803D] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:bg-[#193A2A] dark:text-[#86EFAC]"
          : "bg-[#ECE8FF] text-[#5B3DF0] hover:bg-[#E1DBFF] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] dark:bg-[#2E2759] dark:text-[#C4B5FD] dark:hover:bg-[#382F6B]"
      } ${className}`}
    >
      {copied ? (
        <Check className="h-3.5 w-3.5" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}

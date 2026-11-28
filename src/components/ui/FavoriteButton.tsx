"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { useClay } from "@/components/providers/ClayProvider";

interface FavoriteButtonProps {
  slug: string;
  toolName?: string;
  size?: "sm" | "md";
  className?: string;
}

export function FavoriteButton({
  slug,
  toolName,
  size = "md",
  className = "",
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite, hydrated } = useClay();
  const [animating, setAnimating] = useState(false);

  const active = hydrated && isFavorite(slug);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(slug);
    setAnimating(true);
    window.setTimeout(() => setAnimating(false), 340);
  };

  const sizeClass = size === "sm" ? "h-9 w-9" : "h-11 w-11";
  const iconSize = size === "sm" ? "h-4 w-4" : "h-5 w-5";

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={active}
      aria-label={
        active
          ? `Remove ${toolName ?? "tool"} from favorites`
          : `Save ${toolName ?? "tool"} to favorites`
      }
      title={active ? "Saved in Favorites" : "Save to Favorites"}
      className={`clay-circle-btn flex cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] ${sizeClass} ${
        active
          ? "text-[#EC4899] ring-2 ring-[#EC4899]/20"
          : "text-[#7A7596] hover:text-[#EC4899] dark:text-[#BDB6DF]"
      } ${className}`}
    >
      <Heart
        className={`${iconSize} transition-transform ${
          active ? "fill-[#EC4899]" : ""
        } ${animating ? "animate-heart-pop" : ""}`}
        aria-hidden="true"
      />
    </button>
  );
}

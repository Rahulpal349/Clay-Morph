"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Heart, Home, User } from "lucide-react";
import { useClay } from "@/components/providers/ClayProvider";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { favorites, hydrated } = useClay();

  const items = [
    { href: "/", label: "Home", icon: Home },
    { href: "/search", label: "Explore", icon: Compass },
    {
      href: "/favorites",
      label: "Favorites",
      icon: Heart,
      badge: hydrated && favorites.length > 0 ? favorites.length : undefined,
    },
    { href: "/settings", label: "Profile", icon: User },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#7C5CFC]/10 bg-white/95 px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-10px_28px_-10px_rgba(74,58,160,0.14)] backdrop-blur-xl md:hidden dark:border-[#A78BFA]/15 dark:bg-[#191630]/95"
    >
      <ul className="mx-auto grid max-w-md grid-cols-4 gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-2xl py-2 text-[11px] font-bold transition-all active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] ${
                  active
                    ? "bg-[#EFEAFF] text-[#593CE0] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:bg-[#2C2555] dark:text-[#C4B5FD]"
                    : "text-[#5E597B] hover:text-[#1E1B3A] dark:text-[#B4AED6] dark:hover:text-white"
                }`}
              >
                <span className="relative">
                  <Icon
                    className={`h-5 w-5 ${active ? "stroke-[2.4]" : "stroke-[1.9]"}`}
                    aria-hidden="true"
                  />
                  {item.badge !== undefined && (
                    <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#EC4899] px-1 text-[10px] font-extrabold text-white">
                      {item.badge}
                    </span>
                  )}
                </span>
                <span>{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

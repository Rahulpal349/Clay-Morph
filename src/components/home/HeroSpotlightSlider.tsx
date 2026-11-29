"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Gamepad2,
  HeartPulse,
  Sparkles,
  Type,
} from "lucide-react";

interface HeroSpotlightSliderProps {
  totalTools: number;
  gamesCount: number;
  healthCount: number;
  textToolsCount: number;
}

interface BannerSlide {
  id: string;
  label: string;
  badgeText: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  watermark: string;
  gradient: string;
  outerShadow: string;
  ctaTextColor: string;
  ctaIconBg: string;
  icon: "sparkles" | "games" | "health" | "text";
}

const AUTO_ADVANCE_MS = 4000;

function renderSlideIcon(icon: BannerSlide["icon"]) {
  switch (icon) {
    case "games":
      return <Gamepad2 className="h-3.5 w-3.5" aria-hidden="true" />;
    case "health":
      return <HeartPulse className="h-3.5 w-3.5" aria-hidden="true" />;
    case "text":
      return <Type className="h-3.5 w-3.5" aria-hidden="true" />;
    default:
      return <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />;
  }
}

export function HeroSpotlightSlider({
  totalTools,
  gamesCount,
  healthCount,
  textToolsCount,
}: HeroSpotlightSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const slides: BannerSlide[] = [
    {
      id: "default",
      label: "All Tools",
      badgeText: `${totalTools} Free Everyday Tools`,
      title: "Soft, instant & private by default.",
      description:
        "Every calculator and converter runs directly inside your browser with zero sign-up, instant live results, and saved favorites.",
      ctaLabel: "Try Age Calculator",
      ctaHref: "/tools/age-calculator",
      watermark: "🧮",
      gradient: "linear-gradient(135deg, #8364ff 0%, #714ef7 55%, #6240eb 100%)",
      outerShadow: "0 18px 36px -14px rgba(108, 74, 247, 0.55)",
      ctaTextColor: "#6341EC",
      ctaIconBg: "#ECE8FF",
      icon: "sparkles",
    },
    {
      id: "games",
      label: "Games",
      badgeText: `${gamesCount} Quick Games & Brain Tests`,
      title: "Play arcade classics, memory & cognitive tests.",
      description:
        "Challenge your reflexes and focus with Reaction Time, Chimp Test, Stroop Challenge, Snake, and 2048 — fair scoring and daily surprises.",
      ctaLabel: "Explore Games",
      ctaHref: "/category/games",
      watermark: "🎮",
      gradient: "linear-gradient(135deg, #f16d22 0%, #dd4c14 55%, #be3509 100%)",
      outerShadow: "0 18px 36px -14px rgba(221, 76, 20, 0.5)",
      ctaTextColor: "#C53A0B",
      ctaIconBg: "#FFE9DF",
      icon: "games",
    },
    {
      id: "health",
      label: "Health",
      badgeText: `${healthCount} Health & Vision Awareness Tools`,
      title: "Track body metrics & check your vision online.",
      description:
        "Calculate BMI and daily calories, monitor heartbeats, and try non-diagnostic Color Blind, Eye Sharpness, Astigmatism, and Blind Spot checks.",
      ctaLabel: "Explore Health",
      ctaHref: "/category/health",
      watermark: "💗",
      gradient: "linear-gradient(135deg, #ef5393 0%, #da2873 55%, #b9175b 100%)",
      outerShadow: "0 18px 36px -14px rgba(218, 40, 115, 0.5)",
      ctaTextColor: "#B9175B",
      ctaIconBg: "#FFE6F0",
      icon: "health",
    },
    {
      id: "text-tools",
      label: "Text Tools",
      badgeText: `${textToolsCount} Smart Text & Writing Tools`,
      title: "Format, count, transform & clean text in seconds.",
      description:
        "Instant word and character counts, case conversion, URL slugs, line deduplication, Morse & binary translators, and clean Lorem Ipsum.",
      ctaLabel: "Explore Text Tools",
      ctaHref: "/category/text-tools",
      watermark: "✍️",
      gradient: "linear-gradient(135deg, #2b9af0 0%, #0d7ed4 55%, #0661ad 100%)",
      outerShadow: "0 18px 36px -14px rgba(13, 126, 212, 0.5)",
      ctaTextColor: "#0661AD",
      ctaIconBg: "#E3F2FF",
      icon: "text",
    },
  ];

  const totalSlides = slides.length;
  const currentSlide = slides[activeIndex];

  const goTo = useCallback(
    (index: number) => {
      const normalized = ((index % totalSlides) + totalSlides) % totalSlides;
      setActiveIndex(normalized);
    },
    [totalSlides]
  );

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        setActiveIndex((prev) => (prev + 1) % totalSlides);
      }
    }, AUTO_ADVANCE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex, totalSlides]);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured tool spotlights"
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsPaused(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      className="relative mt-6 overflow-hidden rounded-[26px] border border-white/25 text-white transition-[box-shadow] duration-700"
      style={{ boxShadow: currentSlide.outerShadow }}
    >
      {/* Tactile fixed inner clay gloss frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[26px]"
        style={{
          boxShadow:
            "inset 0 2px 6px rgba(255, 255, 255, 0.35), inset 0 -4px 10px rgba(25, 15, 65, 0.2)",
        }}
      />

      {/* Horizontal sliding track */}
      <div
        className="flex items-stretch transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
      >
        {slides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className="relative flex w-full shrink-0 flex-col justify-center p-5 pb-11 sm:px-7 sm:pt-7 sm:pb-10"
              style={{ background: slide.gradient }}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-white/15 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-6 bottom-4 hidden text-6xl opacity-25 select-none sm:block"
              >
                {slide.watermark}
              </div>

              <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold backdrop-blur-xs">
                    {renderSlideIcon(slide.icon)}
                    <span>{slide.badgeText}</span>
                  </div>

                  <h2 className="mt-3 text-xl font-black tracking-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.1)] sm:text-2xl">
                    {slide.title}
                  </h2>

                  <p className="mt-1.5 text-sm leading-relaxed font-semibold text-white/95 drop-shadow-[0_1px_1px_rgba(0,0,0,0.08)]">
                    {slide.description}
                  </p>
                </div>

                <div
                  className="shrink-0"
                  onMouseEnter={() => setIsPaused(true)}
                  onMouseLeave={() => setIsPaused(false)}
                >
                  <Link
                    href={slide.ctaHref}
                    tabIndex={isActive ? 0 : -1}
                    className="inline-flex h-12 items-center gap-3 rounded-full bg-white px-5 text-sm font-black shadow-[0_12px_24px_-8px_rgba(20,10,60,0.42)] transition-transform hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    style={{ color: slide.ctaTextColor }}
                  >
                    <span>{slide.ctaLabel}</span>
                    <span
                      className="flex h-7 w-7 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: slide.ctaIconBg,
                        color: slide.ctaTextColor,
                      }}
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Minimal Automatic Slide Indicators */}
      <div
        className="pointer-events-auto absolute inset-x-0 bottom-3.5 z-20 flex items-center justify-center px-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose spotlight banner">
          {slides.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Show ${slide.label} banner (${idx + 1} of ${totalSlides})`}
                title={slide.label}
                onClick={() => goTo(idx)}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  active ? "w-7 bg-white shadow-xs" : "w-2 bg-white/45 hover:bg-white/75"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

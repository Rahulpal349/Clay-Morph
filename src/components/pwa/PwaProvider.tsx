"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { Download, WifiOff, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
  prompt(): Promise<void>;
}

interface PwaContextValue {
  canInstall: boolean;
  isInstalled: boolean;
  isIos: boolean;
  isOnline: boolean;
  swReady: boolean;
  promptInstall: () => Promise<"accepted" | "dismissed" | "unavailable">;
}

const DISMISS_KEY = "claytools:pwa_dismissed";

const PwaContext = createContext<PwaContextValue | null>(null);

function subscribeOnline(callback: () => void) {
  window.addEventListener("online", callback);
  window.addEventListener("offline", callback);
  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
  };
}

function getOnlineSnapshot() {
  return navigator.onLine;
}

function getOnlineServerSnapshot() {
  return true;
}

function subscribeStandalone(callback: () => void) {
  const mql = window.matchMedia("(display-mode: standalone)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getStandaloneSnapshot() {
  const nav = navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    nav.standalone === true
  );
}

function getFalseServerSnapshot() {
  return false;
}

function subscribeNoop() {
  return () => {};
}

function getIosSnapshot() {
  const ua = navigator.userAgent;
  return (
    /iPhone|iPad|iPod/i.test(ua) &&
    !(window as Window & { MSStream?: unknown }).MSStream
  );
}

function getDismissedSnapshot() {
  try {
    return window.localStorage.getItem(DISMISS_KEY) === "1";
  } catch {
    return false;
  }
}

export function PwaProvider({ children }: { children: React.ReactNode }) {
  const isOnline = useSyncExternalStore(
    subscribeOnline,
    getOnlineSnapshot,
    getOnlineServerSnapshot
  );
  const isStandalone = useSyncExternalStore(
    subscribeStandalone,
    getStandaloneSnapshot,
    getFalseServerSnapshot
  );
  const isIos = useSyncExternalStore(
    subscribeNoop,
    getIosSnapshot,
    getFalseServerSnapshot
  );
  const storedDismissed = useSyncExternalStore(
    subscribeNoop,
    getDismissedSnapshot,
    getFalseServerSnapshot
  );

  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [justInstalled, setJustInstalled] = useState(false);
  const [swReady, setSwReady] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  // Register Service Worker in production; in dev mode clean up old SW/caches so HMR never serves stale UI
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      if (process.env.NODE_ENV === "production") {
        navigator.serviceWorker
          .register("/sw.js", { scope: "/" })
          .then(() => setSwReady(true))
          .catch(() => {
            // Service worker registration unsupported or blocked
          });
      } else {
        navigator.serviceWorker
          .getRegistrations()
          .then((regs) => Promise.all(regs.map((r) => r.unregister())))
          .catch(() => {});
        if ("caches" in window) {
          caches
            .keys()
            .then((keys) =>
              Promise.all(
                keys
                  .filter((k) => k.startsWith("claytools-"))
                  .map((k) => caches.delete(k))
              )
            )
            .catch(() => {});
        }
      }
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setDeferredPrompt(null);
      setJustInstalled(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstall);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstall);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const promptInstall = useCallback(async () => {
    if (!deferredPrompt) return "unavailable" as const;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setDeferredPrompt(null);
    }
    return outcome;
  }, [deferredPrompt]);

  const dismissBanner = () => {
    setBannerDismissed(true);
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  };

  const isInstalled = isStandalone || justInstalled;
  const canInstall = Boolean(deferredPrompt) && !isInstalled;
  const showInstallBanner = canInstall && !bannerDismissed && !storedDismissed;

  return (
    <PwaContext.Provider
      value={{
        canInstall,
        isInstalled,
        isIos,
        isOnline,
        swReady,
        promptInstall,
      }}
    >
      {children}

      {/* Non-intrusive Offline Status Chip */}
      {!isOnline && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#7C5CFC]/20 bg-white/95 px-4 py-2 text-xs font-extrabold text-[#1E1B3A] shadow-lg backdrop-blur-md md:bottom-5 dark:border-[#A78BFA]/25 dark:bg-[#211E3A]/95 dark:text-white"
        >
          <WifiOff className="h-3.5 w-3.5 text-[#593CE0] dark:text-[#C4B5FD]" aria-hidden="true" />
          <span>Offline mode — cached tools active</span>
        </div>
      )}

      {/* Subtle Install Prompt Banner when browser supports one-tap install */}
      {showInstallBanner && (
        <div
          role="dialog"
          aria-label="Install ClayTools web app"
          className="clay-card animate-clay-reveal fixed right-4 bottom-20 left-4 z-50 mx-auto flex max-w-md items-center justify-between gap-3 border border-[#7C5CFC]/20 p-3.5 shadow-[0_20px_44px_-12px_rgba(74,58,160,0.32)] md:right-5 md:bottom-5 md:left-auto dark:border-[#A78BFA]/25"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8B6DFF] to-[#6341EC] text-sm font-black text-white shadow-sm">
              C
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-black text-[#1E1B3A] dark:text-white">
                Install ClayTools App
              </p>
              <p className="truncate text-xs font-semibold text-[#5E597B] dark:text-[#B4AED6]">
                Launch offline from your home screen
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => void promptInstall()}
              className="clay-cta inline-flex min-h-10 cursor-pointer items-center gap-1.5 px-3.5 py-2 text-xs font-extrabold"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Install</span>
            </button>
            <button
              type="button"
              onClick={dismissBanner}
              aria-label="Dismiss install prompt"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#5E597B] hover:bg-[#F3F0FF] dark:text-[#B4AED6] dark:hover:bg-[#2A244D]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </PwaContext.Provider>
  );
}

export function usePwa() {
  const ctx = useContext(PwaContext);
  if (!ctx) {
    throw new Error("usePwa must be used inside PwaProvider");
  }
  return ctx;
}

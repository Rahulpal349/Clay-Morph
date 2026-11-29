"use client";

import { useCallback, useRef, useSyncExternalStore } from "react";

const LOCAL_STORE_EVENT = "claytools-local-store-change";

/**
 * SSR-safe localStorage hook built with useSyncExternalStore.
 * Avoids hydration mismatches and synchronous setState-in-effect warnings.
 */
export function useLocalState<T>(
  key: string,
  initialValue: T
): [T, (next: T | ((prev: T) => T)) => void] {
  const initialRef = useRef(initialValue);
  const cacheRef = useRef<{ raw: string | null; value: T }>({
    raw: null,
    value: initialValue,
  });

  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const handleStorage = (e: StorageEvent) => {
        if (e.key === null || e.key === key) onStoreChange();
      };
      const handleLocal = (e: Event) => {
        const detailKey = (e as CustomEvent<string>).detail;
        if (!detailKey || detailKey === key) onStoreChange();
      };
      window.addEventListener("storage", handleStorage);
      window.addEventListener(LOCAL_STORE_EVENT, handleLocal);
      return () => {
        window.removeEventListener("storage", handleStorage);
        window.removeEventListener(LOCAL_STORE_EVENT, handleLocal);
      };
    },
    [key]
  );

  const getSnapshot = useCallback((): T => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === cacheRef.current.raw) {
        return cacheRef.current.value;
      }
      if (raw === null) {
        cacheRef.current = { raw: null, value: initialRef.current };
        return initialRef.current;
      }
      const parsed = JSON.parse(raw) as T;
      cacheRef.current = { raw, value: parsed };
      return parsed;
    } catch {
      return initialRef.current;
    }
  }, [key]);

  const getServerSnapshot = useCallback((): T => initialRef.current, []);

  const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      try {
        const current = getSnapshot();
        const resolved =
          typeof next === "function"
            ? (next as (prev: T) => T)(current)
            : next;
        const serialized = JSON.stringify(resolved);
        window.localStorage.setItem(key, serialized);
        cacheRef.current = { raw: serialized, value: resolved };
        window.dispatchEvent(
          new CustomEvent(LOCAL_STORE_EVENT, { detail: key })
        );
      } catch {
        // Ignore storage quota / private mode issues
      }
    },
    [getSnapshot, key]
  );

  return [value, setValue];
}

"use client";

import { useMemo, useSyncExternalStore } from "react";

const KEY = "favorite-recipes";
const EVENT = "favorites-change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}

export function useFavorites() {
  const raw = useSyncExternalStore(subscribe, () => localStorage.getItem(KEY), () => null);
  const ids = useMemo<number[]>(() => (raw ? JSON.parse(raw) : []), [raw]);

  function toggle(id: number) {
    const next = ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
    localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  }

  return { ids, toggle };
}